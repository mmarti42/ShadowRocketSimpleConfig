## Mission
Maintain ShadowRocket (iOS) routing rules. Goal: 100% valid syntax, no duplicates, correct policy binding.

## Layout
- `baseline.conf` — master config. Holds `[General]` settings, DNS, and `[Rule]` section.
- `lists/client-ru-geosite.list` — generated union of `category-ru` and `yandex` from the Loyalsoldier GeoSite used by the other clients. The other lists remain available as standalone legacy sets.
- `README.md` — user-facing. Edit only when public structure/usage changes.

## Config ↔ Lists binding (STRICT, easy to break)
- Policy for each list is set **once** in `baseline.conf` via a `RULE-SET,<raw-url>,<POLICY>` line. The `.list` file itself carries no policy.
- Imports use full raw URLs (`raw.githubusercontent.com/.../lists/X.list`), NOT local paths.
- Confirm each active `RULE-SET` import appears only once and points to an existing file or the upstream Loyalsoldier RU CIDR list.
- Keep current administrator domain overrides first, followed by direct domains and Russian and local IP rules. End with `FINAL,VPN-Pool`.

## Standalone legacy list policies
- PROXY: ai, main, zetaservices, games, nevamessenger, fitness, music, video, redtube
- DIRECT (bypass proxy): rudirect, rubanking, ruipchecker
- REJECT: ruads

## `.list` syntax rules
- Format: `TYPE,VALUE` (2 columns). IP rules need trailing `,no-resolve` (`IP-CIDR`, `IP-CIDR6`, `IP-ASN`).
- Types UPPERCASE (`DOMAIN-SUFFIX`, `DOMAIN`, `DOMAIN-KEYWORD`, `DOMAIN-WILDCARD`, `IP-CIDR`, `IP-CIDR6`, `IP-ASN`, `USER-AGENT`, `URL-REGEX`).
- No `#` comments. Max one blank line as separator.
- Sort by VALUE, case-insensitive A→Z.
- Deduplicate across the legacy lists. The generated list is independent and can contain those domains.

## Placement guide (which list for new rule)
- `ai` LLMs/AI APIs/CDNs · `games` PlayStation/Xbox/launchers · `fitness` health · `music` streaming · `video` streaming/TV · `nevamessenger` Neva messenger · `redtube` RedTube/RedMusic · `zetaservices` Zeta/VK-like · `main` everything else (social, news, dev, tools).
- `rudirect` Russian local services (gov, retail, telecom, .ru/.рф) · `rubanking` banks/fintech/payments · `ruipchecker` IP-check services · `ruads` Russian ad/tracker → REJECT.

## Workflow for adding rules
1. For a live routing override, mirror the published subscription rule at the top of `baseline.conf`.
2. For a legacy list, pick the category above and preserve its format.
3. Dedupe across ALL lists first.
4. Insert at correct alphabetical position.
5. Aggregate: a new `DOMAIN-SUFFIX,example.com` makes any `DOMAIN,*.example.com` / narrower suffix redundant — delete the redundant entries.
6. Sanity check: no comments, no dup values, uppercase types, IP rules have `,no-resolve`.
