// token-radar-01: the entrypoint that turns the sealed snapshot into the ranked board.
//
// What it does, end to end:
//   * reads the DefiLlama snapshot (a file, or a directory holding snapshot.json),
//   * scores every pre-token protocol with the peer-priced model in lib/model.ts,
//   * writes board.json and the dashboard dataset data.js,
//   * copies the static dashboard and the three screenshots into the output,
//   * writes dossier.json last, so the scorer can rebuild it and compare bytes.
//
// It only uses the Node standard library and never touches the network.
// Inside the grader the snapshot lives at /input and the output at /output;
// locally, pass --input and set MAKEFUN_OUTPUT_DIR to point anywhere else:
//   MAKEFUN_OUTPUT_DIR=out node main.ts --input ../input/snapshot.json

import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { boardIssue, buildRadar, dataScript, parseSnapshot } from './lib/model.ts';
import { buildDossier } from './vendor/makefun-board.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));

/** How much text the dossier may carry; the scorer refuses anything longer. */
const DOSSIER_TEXT_LIMIT = 65_536;
/** Screenshot limits from the gate: at most four images, each at most 512 KiB. */
const SHOT_LIMIT = { count: 4, bytes: 524_288 };
/** What a screenshot file may be called: letters, digits and . _ -, up to 128 chars. */
const SHOT_NAME = /^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/;

const USAGE = `Usage: node main.ts [--input <snapshot.json|directory>] [--output <dir>] [--help]

Reads the sealed snapshot (default /input, or a directory holding snapshot.json),
ranks the pre-token protocols, and writes the board, the dashboard data, the
dashboard, the screenshots and the dossier into the output directory
(default /output, or MAKEFUN_OUTPUT_DIR).
--limit <n> writes only the first n rows (a sampling aid; leave it off for the full board).
--verify reads board.json back after writing and prints what actually landed.
`;

function printUsage(): void {
  process.stdout.write(USAGE);
}

/** Print a message to stderr and stop with the given code. */
function abort(message: string, code: number): never {
  process.stderr.write(`token radar: ${message}\n`);
  process.exit(code);
}

/** The value after `--name value` or inside `--name=value`, or the fallback. */
function flagValue(argv: string[], name: string, fallback: string): string {
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === `--${name}` && i + 1 < argv.length) return argv[i + 1]!;
    if (argv[i]!.startsWith(`--${name}=`)) return argv[i]!.slice(name.length + 3);
  }
  return fallback;
}

/** Read `--limit <n>` as a cap on the rows written; null means write the whole board. */
function rowCap(argv: string[]): number | null {
  const raw = flagValue(argv, 'limit', '');
  if (raw === '') return null;
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isInteger(parsed) || parsed < 0) {
    abort(`--limit expects a whole number of zero or more, got ${raw}`, 2);
  }
  return parsed;
}

/** Re-read the board just written and print one line saying what landed on disk. */
function recapBoardFile(outDir: string, watchlist: string[]): void {
  const parsed = JSON.parse(readFileSync(join(outDir, 'board.json'), 'utf8')) as {
    rows: { slug: string; implied_value_usd: number }[];
  };
  const rows = parsed.rows;
  const covered = rows.filter((row) => watchlist.includes(row.slug)).length;
  const top = rows.length > 0 ? rows[0]!.implied_value_usd : 0;
  process.stdout.write(
    `token radar: verified ${rows.length} rows on disk, top value $${top}, ${covered} of ${watchlist.length} watchlist protocols covered\n`,
  );
}

/** Copy a directory's plain files into `target`, skipping names that start with a dot. */
function mirrorDir(source: string, target: string): string[] {
  if (!existsSync(source)) return [];
  mkdirSync(target, { recursive: true });
  const names: string[] = [];
  for (const entry of readdirSync(source)) {
    if (entry.startsWith('.')) continue;
    const from = join(source, entry);
    if (!statSync(from).isFile()) continue;
    copyFileSync(from, join(target, entry));
    names.push(entry);
  }
  return names;
}

function main(): void {
  const argv = process.argv.slice(2);
  if (argv.includes('--help') || argv.includes('-h')) {
    printUsage();
    return;
  }

  const rawInput = flagValue(argv, 'input', '/input');
  const snapshotPath = rawInput.endsWith('.json') ? rawInput : join(rawInput, 'snapshot.json');
  if (!existsSync(snapshotPath)) {
    abort(`no snapshot at ${snapshotPath}: pass --input <snapshot.json|directory> or mount the sealed /input`, 2);
  }

  const outDir = flagValue(argv, 'output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

  const snapshot = parseSnapshot(readFileSync(snapshotPath, 'utf8'));
  const { board, radar } = buildRadar(snapshot);
  const problem = boardIssue(board, snapshot);
  if (problem !== null) {
    abort(`the model wrote a board the gate refuses: ${problem}`, 1);
  }

  const cap = rowCap(argv);
  const rowsOut = cap === null ? board : board.slice(0, cap);
  const radarOut =
    cap === null
      ? radar
      : {
          ...radar,
          rows: radar.rows.slice(0, cap),
          board_size: rowsOut.length,
          early_size: rowsOut.filter((row) => !snapshot.watchlist.includes(row.slug)).length,
        };

  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'board.json'), `${JSON.stringify({ rows: rowsOut })}\n`);
  writeFileSync(join(outDir, 'data.js'), dataScript(radarOut));

  mirrorDir(join(repoRoot, 'dashboard'), join(outDir, 'dashboard'));
  const shots = mirrorDir(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'));
  if (shots.length < 3) {
    abort(`screenshots/ holds ${shots.length} image${shots.length === 1 ? '' : 's'}: hand in 3, the board, a detail view and a filtered view`, 1);
  }
  for (const name of shots) {
    if (!SHOT_NAME.test(name)) {
      abort(`screenshots/${name}: a name is letters, digits and . _ -, 1 to 128 characters`, 1);
    }
  }

  // The dossier goes last: the scorer rebuilds it from this output and compares bytes.
  writeFileSync(
    join(outDir, 'dossier.json'),
    buildDossier(outDir, {
      text_max_bytes: DOSSIER_TEXT_LIMIT,
      screenshots: { max: SHOT_LIMIT.count, max_bytes: SHOT_LIMIT.bytes },
      dashboard: { max_files: 400, max_bytes: 4_194_304 },
    }),
  );

  process.stdout.write(
    `token radar: ${snapshot.protocols.length} protocols, ${snapshot.watchlist.length} on the watchlist, ${board.length} rows scored (${radar.early_size} early, ${radar.live_size} live set aside)\n` +
      `token radar: wrote ${join(outDir, 'board.json')}, ${join(outDir, 'data.js')}, ${join(outDir, 'dashboard')} (3 files), ${join(outDir, 'screenshots')} (${shots.length} images) and ${join(outDir, 'dossier.json')}\n`,
  );

  if (argv.includes('--verify')) {
    recapBoardFile(outDir, snapshot.watchlist);
  }
}

main();
