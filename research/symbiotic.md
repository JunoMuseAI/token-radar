# Symbiotic (symbiotic)

- **Slug:** `symbiotic` · **Category:** Collateral Markets · **Board rank:** #19
- **Snapshot (2026-11-14 DefiLlama, via board.json):** TVL $253.9M, 7d −12.0%, chain: Ethereum only. No token listed (gecko_id/symbol null).
- **Researched:** 2026-12-06

## Summary

Symbiotic is a permissionless, modular shared-security (restaking) protocol on Ethereum: any ERC-20 can be deposited as collateral into a vault, a curator delegates that stake to operators securing external networks, and networks can slash misbehaving stake. Since Core V2 (1 July 2026) it has repositioned as collateral-markets infrastructure — vault capital can also be allocated into outside lending markets via adapters (e.g. "Liquid Lane"). It is a restaking protocol, not a lending vault curator; the snapshot's "Collateral Markets" category reflects the Core V2 pivot.

## Verified facts

- Permissionless restaking protocol on Ethereum mainnet (full launch with slashing 28 Jan 2025), co-founded by Misha Putiatin and Algys Ievlev; accepts any ERC-20 as collateral, unlike ETH-centric EigenLayer. At mainnet launch ~50 networks, 55 vaults and 78 operators were integrated. https://www.theblock.co/news/business/2025-01-28-symbiotic-permissionless-modular-restaking-protocol-ethereum-mainnet-337447 · https://blog.web3wagmi.com/symbiotic-guide
- Architecture: five primitives — Collateral, Vaults, Operators, Networks, Resolvers. A vault holds a single collateral token; its curator sets delegation, limits and slashing parameters; stake is delegated to operators who secure networks. https://www.canhav.co/networks/symbiotic?tab=agent-skills
- Raised $5.8M seed (June 2024, co-led by Paradigm and cyber.Fund) and a $29M Series A (Jan 2025, led by Pantera Capital, with Coinbase Ventures); total funding ~$34.8M. https://www.onchainatlas.org/symbiotic/history/ · https://coinalertnews.com/news/2026/06/25/symbiotic-token-skepticism-galaxy-tokenet
- TVL peaked near $2.7B in Dec 2024, then fell sharply; a Nov 2026 risk review put the book at $287M, down 41% from $489M a month earlier, with no slashing/exploit behind the drop. https://blog.web3wagmi.com/symbiotic-guide · https://10k.nyxshcon.org/risk/symbiotic
- **Core V2 launched 1 July 2026**, adding shared collateral for insurance, credit and tokenised-asset settlement; reported 80+ vaults, ~74,000 stakers and 111 operators. A "Liquid Lane" product offers instant stablecoin redemptions of tokenised assets (e.g. Midas mGLO against USDC). https://www.onchainatlas.org/symbiotic/history/ · https://www.canhav.co/networks/symbiotic?tab=research · https://10k.nyxshcon.org/risk/symbiotic
- **Named vaults / curators on Symbiotic:** Mellow runs modular, risk-isolated LRT vaults on Symbiotic (each with its own assets, operators and risk profile); ether.fi restakes via Symbiotic (weETH); Bedrock uniBTC vaults (1,027 uniBTC in the book per Nov 2026 review). https://www.lst.ink/compare/etherfi-vs-mellow · https://10k.nyxshcon.org/risk/symbiotic
- Governance/admin (third-party risk review, Nov 2026): a 2-of-3 Safe owns the VaultFactory, DelegatorFactory, SlasherFactory and fee registry, with **no timelock**; a second 3-of-5 Safe approves new adapter routes. Core contracts themselves are immutable once deployed. https://10k.nyxshcon.org/risk/symbiotic · https://bestdapps.com/blogs/news/symbiotic-restaking-architecture-immutable-core-contracts-collateral-vaults-and-slashing-resolvers

## Points / activity mechanics (verified, official docs)

- **Symbiotic Points** reward participants providing economic security; earned by depositing collateral into vaults and, in Season 2, by delegating that collateral to secure networks. https://docs.symbiotic.fi/get-started/resources/points-program
- **Season 1 (pre-deposit):** from June 2024, deposits into vaults earned basic points while funds sat idle. **Season 2 (active delegation):** from Jan 2025, collateral actually delegated to a network earns roughly double the points plus native network rewards. https://fantasy-macrame-879.notion.site/Symbiotic-Points-Season-2-1cfe4dffad498070b220f806101aa321
- Season 2 allocation (official Notion deep-dive): each network receives up to 5% of points for its treasury/partners, a default 5% goes to operators, and 90%+ is distributed among vaults opted into the network by stake; vault curators can take an admin fee of up to 5%, the rest goes to stakers pro-rata. Network points/hour = network stake × points rate × 0.001 (max rate 0.0005/hr). https://symbioticfi.notion.site/Symbiotic-Season-2-Points-Deep-Dive-1bb81c079c1780f4bb89cd4c024ce624
- **Core V2 points:** "V2 points per hour = Vault TVL allocated to adapters × 0.001." https://docs.symbiotic.fi/get-started/resources/points-program
- Points are an off-chain scoreboard; the project has made no contractual commitment to convert them into anything. https://blog.web3wagmi.com/symbiotic-guide

## Lockup / exit risks

- Withdrawals are **two-step and epoch-based** (official docs): a request made in epoch k becomes claimable only after epoch k+1 ends — with a 7-day vault epoch that is a **7–14 day delay** depending on when in the epoch the request was made. Requested funds **remain slashable** until the claim boundary. https://docs.symbiotic.fi/learn/mechanics/epochs-and-delays
- Slashing risk: networks can slash delegated collateral for operator misbehaviour; vault epoch length bounds the slashing look-back window. https://docs.symbiotic.fi/learn/mechanics/epochs-and-delays
- Collateral risk: any ERC-20 can be collateral, so volatile/thinly-traded assets can leave networks under-collateralised. https://www.canhav.co/networks/symbiotic?tab=agent-skills
- No minimum deposit or whitelist is imposed by the core protocol (permissionless); individual curated vaults (e.g. some Mellow LRT vaults) may be closed to direct deposits. https://paragraph.com/@nexxie/study-with-synbiotic-restaking

## Token status — verified, no token

- **No live native token as of Dec 2026.** Multiple independent sources agree: "Symbiotic has no live native token as of mid-2026. There has been no token generation event, no announced supply, no vesting schedule, and no confirmed conversion or airdrop mechanics." (web3wagmi guide); "As of December 2026, Symbiotic has not launched its own token… no supply, allocation or launch timeline has been publicly confirmed." (Crypto Coin Show profile, updated Oct 2026). https://blog.web3wagmi.com/symbiotic-guide · https://cryptocoinshow.com/company/symbiotic/
- No TGE date has been announced; the two-year points program (since June 2024) without a token has drawn public skepticism in 2026 coverage, with competitors EigenLayer and Babylon already having live tokens. https://coinalertnews.com/news/2026/06/25/symbiotic-token-skepticism-galaxy-tokenet · https://rwatimes.io/articles/financefeeds-symbiotics-token-plans-face-steep-skepticism-for-2026-1091046039
- **Scam warning:** the similarly named SIS token belongs to Symbiosis Finance, an unrelated cross-chain project; there is no official Symbiotic token to buy, no presale and no claim page — any site offering those is a scam. Official app: app.symbiotic.fi; docs: docs.symbiotic.fi. https://blog.web3wagmi.com/symbiotic-guide

## NOT VERIFIED

- The current full list of live vaults and their curators (only Mellow, ether.fi/weETH and Bedrock uniBTC vaults were individually confirmed; vault rosters change and the app is the source of truth).
- Current points rates per network and whether Season 2 is still the live season (official docs describe Core V2 points; no season-end date found).
- Any TGE hint beyond the skepticism coverage — no rumour with a date or source was found; treat any "Symbiotic token soon" claim as unverified.
