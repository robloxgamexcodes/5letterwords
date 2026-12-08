// Outbound directory / launch-site badges shown in the footer carousel (see components/layout/DirectoryBadges.astro).
//
// HOW IT WORKS
//   - Only entries with `enabled: true` are rendered.
//   - "Generic" badges (a badge image + a link to the directory's homepage) are enabled.
//   - "Listing" badges point at YOUR listing page on that directory. They start disabled because the listing for
//     5letterwords.se does not exist yet. Submit the site to the directory, paste the listing URL into `href`
//     (and the badge URL into `src` if the directory gives a site-specific one), then set `enabled: true`.
//   - Every enabled badge image host must be allowed in vercel.json -> Content-Security-Policy -> img-src.
//     All hosts below are already allowed. `npm run build` fails if you add a host that is not.
//
// ADDING A NEW BADGE: add one object to DIRECTORIES. Nothing else needs to change (except img-src for a new host).

export interface Directory {
  name: string;
  /** Where the badge links to (directory homepage, or your listing page for "listing" badges). */
  href: string;
  /** Badge image URL. */
  src: string;
  alt: string;
  /** Rendered width in px (default 120). Height is always 36. */
  width?: number;
  /** Height fixed at 36px, width follows the image. */
  autoWidth?: boolean;
  /** Link rel. Default: "noopener noreferrer". */
  rel?: string;
  title?: string;
  /** false = kept in this file but not rendered (waiting for you to submit the site / paste the listing URL). */
  enabled: boolean;
  /** Free-text reminder for disabled entries. */
  note?: string;
}

/** Footer carousel settings. */
export const DIRECTORY_SETTINGS = {
  /** Heading above the carousel. */
  title: 'Featured on',
  /** true = carousel on every page's footer; false = homepage only (fewer sitewide outbound links). */
  sitewide: true,
};

const SUBMIT_FIRST = 'Submit 5letterwords.se here, paste your listing URL into href (and badge into src if it is site-specific), then set enabled: true.';

export const DIRECTORIES: Directory[] = [
  // ---- Generic badges (enabled) -------------------------------------------------------------------------------
  { name: 'Dofollow.Tools', href: 'https://dofollow.tools', src: 'https://dofollow.tools/badge/badge_light.svg', alt: 'Featured on Dofollow.Tools', enabled: true },
  { name: 'Gets.Tools', href: 'https://gets.tools', src: 'https://gets.tools/badge/badge_light.svg', alt: 'Featured on Gets.Tools', enabled: true },
  { name: 'DeepLaunch', href: 'https://deeplaunch.io', src: 'https://deeplaunch.io/badge/badge_light.svg', alt: 'Featured on DeepLaunch.io', enabled: true },
  { name: 'SuperLaunch List', href: 'https://superlaunchlist.com?ref=https%3A%2F%2F5letterwords.se%2F', src: 'https://superlaunchlist.com/badge.svg', alt: 'Featured on SuperLaunch List', enabled: true },
  { name: 'SuperLaunch AI', href: 'https://superlaunchai.com/', src: 'https://superlaunchai.com/badge.svg', alt: 'Curated on SuperLaunch AI', enabled: true },
  { name: 'NavFolders', href: 'https://navfolders.com', src: 'https://navfolders.com/badge/nav_light.svg', alt: 'NavFolders', enabled: true },
  { name: 'ToolDirs', href: 'https://tooldirs.com', src: 'https://tooldirs.com/badge/badge_light.svg', alt: 'Featured on ToolDirs', enabled: true },
  { name: 'FreeAI', href: 'https://www.freeai.run', src: 'https://www.freeai.run/badge/badge_light.svg', alt: 'Featured on FreeAI', enabled: true },
  { name: 'ShowMeBestAI', href: 'https://showmebest.ai', src: 'https://showmebest.ai/badge/feature-badge-white.webp', alt: 'Featured on ShowMeBestAI', enabled: true },
  { name: 'First Look', href: 'https://firstlook.tools', src: 'https://firstlook.tools/badge/badge_light.svg', alt: 'Featured on First Look', enabled: true },
  { name: 'AIBoom', href: 'https://aiboom.tools', src: 'https://aiboom.tools/badge/badge_light.svg', alt: 'Featured on AIBoom.Tools', enabled: true },
  { name: 'AITroveX', href: 'https://aitrovex.com', src: 'https://aitrovex.com/badge-listed-light.svg', alt: 'Listed on AITroveX', autoWidth: true, enabled: true },
  { name: 'DANG', href: 'https://dang.ai', src: 'https://assets.dang.ai/badges/dang-verified-light.png', alt: 'Verified on DANG!', rel: 'noopener', enabled: true },
  { name: 'OpenHunts', href: 'https://openhunts.com', src: 'https://cdn.openhunts.com/badges/club.webp', alt: 'OpenHunts Club Member', title: 'OpenHunts Club', enabled: true },
  { name: 'Xinquji', href: 'https://xinquji.com', src: 'https://xinquji.com/badge?lang=en', alt: 'Featured on Xinquji.com', enabled: true },
  { name: 'Twelve Tools', href: 'https://twelve.tools', src: 'https://twelve.tools/badge0-white.svg', alt: 'Featured on Twelve Tools', enabled: true },
  { name: 'SaaSBison', href: 'https://saasbison.com', src: 'https://saasbison.com/badge.png', alt: 'Featured on SaaSBison', rel: 'noopener', enabled: true },
  { name: 'Mydentify', href: 'https://mydentify.com/', src: 'https://mydentify.com/badges/listed-on-mydentify.svg', alt: 'Listed on Mydentify', enabled: true },
  { name: 'SubmitMySaas', href: 'https://submitmysaas.com', src: 'https://submitmysaas.com/featured-badge.png', alt: 'Featured on SubmitMySaas', autoWidth: true, enabled: true },
  { name: 'SaaSGrow', href: 'https://saasgrow.app?ref=5letterwords.se', src: 'https://saasgrow.app/api/badge?type=verified&style=light', alt: '5 Letter Words on SaaSGrow', enabled: true },
  { name: 'StartupTrusted', href: 'https://startuptrusted.com?ref=5letterwords.se', src: 'https://startuptrusted.com/api/badge?type=verified&style=light', alt: '5 Letter Words on StartupTrusted', enabled: true },
  { name: 'CircleSaaS', href: 'https://circlesaasboard.com', src: 'https://circlesaasboard.com/badge.svgt', alt: '5 Letter Words featured on CircleSaaS', enabled: true },
  { name: 'Backlink Dirs', href: 'https://backlinkdirs.com/item/5-letter-word-finder', src: 'https://backlinkdirs.com/badges/badge-listed-dark.svg', alt: '5 Letter Words listed on Backlink Dirs', enabled: true },

  // ---- Listing badges (disabled until the 5letterwords.se listing exists) --------------------------------------
  { name: 'Forg', href: 'https://forg.to', src: 'https://forg.to/api/badges/shipped/YOUR-SLUG?theme=dark&shape=rounded', alt: '5 Letter Words shipped on Forg', enabled: false, note: SUBMIT_FIRST },
  { name: 'Toolfame', href: 'https://toolfame.com', src: 'https://toolfame.com/badge-light.svg', alt: '5 Letter Words featured on Toolfame', enabled: false, note: SUBMIT_FIRST },
  { name: 'Fazier', href: 'https://fazier.com/launches/5letterwords.se', src: 'https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=featured&theme=light', alt: '5 Letter Words featured on Fazier', enabled: false, note: SUBMIT_FIRST },
  { name: 'Aidirs', href: 'https://aidirs.best', src: 'https://aidirs.best/light.svg', alt: '5 Letter Words on Aidirs', enabled: false, note: SUBMIT_FIRST },
  { name: 'Backlink Dirs', href: 'https://backlinkdirs.com/item/5-letter-word-finder', src: 'https://backlinkdirs.com/badges/badge-listed-dark.svg', alt: '5 Letter Words listed on Backlink Dirs', enabled: false, note: SUBMIT_FIRST },
  { name: 'Findly', href: 'https://findly.tools', src: 'https://findly.tools/badges/findly-tools-badge-light.svg', alt: '5 Letter Words featured on Findly.tools', enabled: false, note: SUBMIT_FIRST },
  { name: 'ufind', href: 'https://ufind.best', src: 'https://ufind.best/badges/ufind-best-badge-light.svg', alt: '5 Letter Words featured on ufind.best', width: 136, enabled: false, note: SUBMIT_FIRST },
  { name: 'ToolRoots', href: 'https://toolroots.com', src: 'https://toolroots.com/badge.svg', alt: '5 Letter Words featured on ToolRoots', enabled: false, note: SUBMIT_FIRST },
  { name: 'LaunchIgniter', href: 'https://launchigniter.com', src: 'https://launchigniter.com/api/badge/YOUR-SLUG?theme=light', alt: '5 Letter Words featured on LaunchIgniter', enabled: false, note: SUBMIT_FIRST },
  { name: 'Launch Streak', href: 'https://launchstreak.dev', src: 'https://launchstreak.dev/badge/launch-streak-badge-light.svg', alt: '5 Letter Words launched on Launch Streak', enabled: false, note: SUBMIT_FIRST },
  { name: 'Publish Your SaaS', href: 'https://publishyoursaas.com', src: 'https://publishyoursaas.com/publishyoursaas-badge.svg', alt: '5 Letter Words listed on Publish Your SaaS', enabled: false, note: SUBMIT_FIRST },
  { name: 'Nick Launches', href: 'https://nicklaunches.com', src: 'https://nicklaunches.com/badges/featured.png', alt: '5 Letter Words on Nick Launches', enabled: false, note: SUBMIT_FIRST },
  { name: 'Brick Launch', href: 'https://bricklaun.ch', src: 'https://bricklaun.ch/badge/brick-launch-badge-a-light.svg', alt: '5 Letter Words featured on Brick Launch', enabled: false, note: SUBMIT_FIRST },
  { name: 'NookSaaS', href: 'https://nooksaas.com', src: 'https://nooksaas.com/assets/images/badge.png', alt: '5 Letter Words on NookSaaS', enabled: false, note: SUBMIT_FIRST },
];

/** Badges that are actually rendered. */
export const activeDirectories = () => DIRECTORIES.filter((d) => d.enabled);
