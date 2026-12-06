# Veda — Research Note

- **Slug:** `veda` | **Category:** Onchain Capital Allocator (DefiLlama) | **Researched:** 2026-12-06
- **TVL:** ~$1,563M (DefiLlama snapshot basis, 2026-11-14) | **Chains (board.json):** Ink, Ethereum, Optimism, Monad, Plasma, Hyperliquid L1, Arbitrum, Base, Berachain, Sonic, Binance, BOB, Scroll

## What it does

Veda builds vault infrastructure (the open-source BoringVault standard) that lets exchanges, wallets and protocols offer yield products: a user deposits an asset, receives a share token, and a curator allocates the pooled funds across DeFi protocols and chains under onchain limits. Veda is B2B — there is no public Veda app to deposit into; users reach its vaults through partner front ends. (https://blog.web3wagmi.com/veda-guide)

## Verified facts

- Core product is BoringVault, launched March 2024; Veda announced itself publicly 15 May 2024 as a "native yield" layer. The vault contract is deliberately minimal (~100 lines), with deposits/redemptions (Teller), pricing (Accountant) and rebalancing (Manager) delegated to external modules. (https://blog.web3wagmi.com/veda-guide)
- Named partner vaults powered by Veda: ether.fi Liquid (LIQUIDETH, LIQUIDUSD, LIQUIDBTC on Ethereum), Kraken DeFi Earn (live 26 Jan 2026 in 48 US states, Canada, EEA), MetaMask Money Account, Plasma One, Lombard DeFi Vault, Lido Earn (GGV). (https://blog.web3wagmi.com/veda-guide; https://veda.tech/solutions/solutions-overview-for-etherfi)
- ether.fi Liquid vaults: deposit eETH/weETH/WETH (LIQUIDETH), USDC/USDT/DAI (LIQUIDUSD) or WBTC/eBTC/LBTC/cbBTC (LIQUIDBTC); strategies allocate across Aave, Pendle, Compound, Uniswap and others. Veda reports $2B+ deposits and $75M+ yield generated in ether.fi, 165,000+ lifetime users. (https://veda.tech/solutions/solutions-overview-for-etherfi)
- TVL peaked near $6.15B on 30 Sep 2025 and has fallen sharply since (DefiLlama ~$1.2–1.4B late Nov 2026); much of the peak was Plasma (~$2.9B in Sep 2025, now tens of millions). (https://blog.web3wagmi.com/veda-guide; https://www.coindaro.com/projects/veda-vaults-boringvault-defi/)
- Funding: $18M round led by CoinFund in 2025; no token sold. Team comes out of Seven Seas (yield strategies for Sommelier). (https://blog.web3wagmi.com/veda-guide)
- How a user earns: deposit into a partner vault (e.g. ether.fi Liquid) and hold the share token; yield comes from the underlying strategies (lending, staking, Pendle fixed yield, etc.) and accrues to the share price. There is no direct Veda deposit flow.

## Points program

- **Veda Points (2024 onward):** launched as a multi-season campaign rewarding holding shares in qualifying vaults. Season 1 kicked off 13 June 2024, focused on holding Super Symbiotic LRT (weETHs); points formula reported as USD balance × 0.01 × days held. Lombard's DeFi Vault launch (Sep 2024) advertised 3x Veda Points alongside Lombard's own Lux. Veda said points were non-transferable and blocked restricted jurisdictions including the US. (https://www.gate.com/learn/articles/veda-the-first-native-yield-layer/4537; https://blog.web3wagmi.com/veda-guide)
- **No Veda-run points season was found open as of the 13 Nov 2026 check** by the most recent independent review; live incentives now sit with partners (ether.fi counts Liquid deposits toward its own membership points; Kraken DeFi Earn and MetaMask Money Account pay variable yield with no separate points). Veda has never said whether points convert into anything. (https://blog.web3wagmi.com/veda-guide)

## Token status

- **No VEDA token and no Veda airdrop announced (checked 2026-12-06).** CoinGecko lists no Veda token; Veda has never published a token plan. The 2024 points campaign is the only hint of a distribution and was never tied to a token. Any "VEDA presale / claim / allocation check" is a scam. (https://blog.web3wagmi.com/veda-guide)

## Lockup / exit risks

- Withdrawals from BoringVault products go through a withdrawal queue (AtomicQueue / BoringOnChainQueue): a user requests redemption and a solver fills it, so exit is not instant and depends on solver liquidity. (http://btb.finance/agents/protocols/ether.fi-liquid)
- Incident: DefiLlama's hack list attributes a ~$43,000 loss on 11 Sep 2026 to "Veda's AtomicQueue", affecting eleven ether.fi Liquid users. (https://www.coindaro.com/projects/veda-vaults-boringvault-defi/)
- ether.fi Liquid governance: on 2 Oct 2026 a 4-of-6 Safe handed the Liquid vaults' RolesAuthority to a TimelockController with a 24-hour delay for fee/allowlist changes — but the Safe can still pause the exit queue, accountant and manager with no delay. (https://10k.nyxshcon.org/risk/ether.fi-liquid)
- Concentration: two wallets hold ~47% of all liquidETH; ~31% of Liquid ETH NAV sits in dollar vaults. Strategy risk includes leveraged weETH/WETH loops on Aave. (https://10k.nyxshcon.org/risk/ether.fi-liquid)

## NOT VERIFIED

- Whether Veda Points Season 1 (or any later season) is still accruing in Dec 2026, and whether any points dashboard is currently live — the last dated check found no open season.
- Any APY for a specific Veda-powered vault (yields vary by partner vault and strategy; check the partner's own app).
- Any TGE date, token allocation, or points-to-token conversion — none exists in any primary source.
