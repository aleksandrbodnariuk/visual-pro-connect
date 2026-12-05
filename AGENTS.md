# Project architecture rules

- Admin password resets use an authenticated Edge Function with server-side user_roles checks and the official Auth Admin API; never hash passwords or edit auth tables directly, because Auth owns credential and identity consistency. Founder accounts are protected and passwords never enter logs or persistence.

- Message receipts distinguish persisted sends from confirmed reads using `messageReceipt`; never infer device delivery from a saved row because no device-delivery signal is tracked.

- Paginate social feeds at the database boundary and fetch engagement data only for rendered posts, because large eager loads do not scale on mobile.
- Keep desktop admin navigation as tabs and use a single select control on mobile, because dozens of horizontally scrolling tabs are not discoverable.
- Wide admin datasets must scroll inside their own container or use mobile cards, because the page itself must never overflow horizontally.
- Keep feed engagement Realtime in one channel and refresh only the affected visible post or comment, because full-feed reloads multiply database traffic.
- Lock every SECURITY DEFINER function to a fixed search path, minimal EXECUTE roles, and internal authorization for sensitive work, because grants alone are fragile.
- Rank daily highlighted posts in a bounded SECURITY INVOKER query using existing post RLS and actual reaction rows, because client-side ranking of a partial feed is inaccurate and bypassing access policies is unsafe.- Feed sponsored ads live in their own tables with admin-only approval enforced by a database trigger and are kept separate from the referral ad-order finances, because client checks can be bypassed and mixing them would corrupt payout logic.
- Test and training election campaigns reuse real precincts via a campaign mode and participant list, so deleting them removes only campaign protocols and never the real structure.

- Election simulation (demo/training) only writes input reports and protocols as the system observer; all totals come from the regular counting functions, so demo data exercises the real pipeline.
- Election board counters use independent recorded milestones in every campaign mode; tile colours and stacked bars use the exclusive current status, because later stages must not erase earlier counts or make stacked bars exceed 100%.
- Election screens load precincts by role scope (admin: all, HQ manager: own subtree, observer: only assigned precincts) via `resolvePrecinctScope`, because loading every national precinct on phones does not scale.
- Admin tabs and chart-heavy panels are lazy-loaded with a Suspense fallback, because eager imports made the admin chunk exceed 1 MB.

- Portfolio audio always plays `media_url`; preview/display columns hold optional cover images, and both public portfolio views share one active music player, because artwork must never replace the playable source.
- Personal friend lists (friend_lists + friend_list_members) are owner-only via RLS and many-to-many, because tags are private and one friend may belong to several lists.
- Birthday greetings are single group posts tagged with `posts.target_user_id` and shown on the recipient profile wall (not duplicated), with tagging restricted to greeting-group admins by a database trigger, because copies would split reactions and comments.

- Team (non-party) organizations get a business cabinet backed by team_* tables readable by org members and writable by org managers, because team data must stay inside the organization.
- Organizations are readable only via `can_view_organization` (admin, creator, members, party/HQ/precinct/trainee links), and the nav item shows only when `has_any_org_access`, because outsiders must not know organizations exist.
- Guest presentations are exposed to anonymous visitors only through `get_public_presentation`/`submit_presentation_lead` RPCs with a time window, because team tables must stay member-only.
- Statutory party organizations and election HQs share `party_hqs` but are split by `kind` ('party' in «Партія», 'campaign' in «Вибори» with precincts), because members are registered in organizations while HQs exist only during campaigns.
- Team partners edit only their own branch (team_in_my_subtree) and one tree node may hold a couple (user_id + co_user_id); accounts are bound to placeholder nodes only via `bind_team_partner`, because direct client writes could hijack another person's place.
- Non-manager team partners read only their own subtree plus up to 3 nearest active sponsors, skipping status 'inactive' (team_can_view_partner RLS); managers read and edit the whole tree, because crosslines must stay private.
- Asset upgrades with partner top-ups go only through the `asset_upgrade_with_contribution` RPC, which issues fractional shares (numeric, 4 decimals) at the current price and logs `asset_capital_contributions`, because contributions must never be lost to rounding or split across client writes.
- Native Android/iOS builds use Capacitor with `capacitor.config.ts` (webDir `dist`); native folders are generated locally by the owner, because the sandbox cannot build APKs.
- Android releases use private Supabase Storage, a fixed download redirect, staged unique files and post-publication cleanup; native updates compare Android build codes and open the system browser, because cross-domain asset paths and WebView downloads are unreliable.
- Native push/badge logic lives in shared web code (`src/lib/nativePush.ts`, `badgeApi.ts`, edge `_shared/fcm.ts`) and never in hand-edited `main.tsx` or native folders; Android permissions are re-applied by `npm run android:sync`, because native folders are regenerated and local edits get lost.

- Dialog, alert-dialog, sheet and drawer surfaces use the shared opaque `modal-surface` and themed `modal-overlay` CSS classes; keep portal backgrounds independent of page backgrounds so underlying content cannot bleed through.

- Multi-photo posts use ordered `posts.media_urls`, a legacy cover fallback and shared picker/upload/collage components; sequential uploads avoid phone memory spikes and failed saves clean only newly staged files.

- Team planning uses explicit manager-confirmed levels and action-based progress, never live PV-derived levels; targets and focus remain branch-scoped, and legacy album access is preserved separately so stale volume cannot grant new privileges.
