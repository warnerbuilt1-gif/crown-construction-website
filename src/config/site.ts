export const SITE_NAME = 'Crown Construction'
export const SITE_LEGAL_NAME = 'Crown Construction of Montana'
export const SITE_SLOGAN = 'Built from the ground up.'
export const SITE_CREDENTIALS = [
  'Licensed & Insured',
  'Commercial Construction',
  'Government Bidding',
] as const
export const SITE_OWNER = 'Neal Warner'
export const SITE_OWNER_SHORT = 'Neal'
export const SITE_PHONE_DISPLAY = '(406) 595-4472'
export const SITE_PHONE_TEL = 'tel:4065954472'
export const SITE_EMAIL = '4crownconstruction@gmail.com'
export const GA4_ID: string = 'G-DCXBEKMCTP'
export const SITE_CITY = 'Anaconda'
export const SITE_ADDRESS = '2121 Garfield St, Anaconda, MT 59711'
export const SITE_ESTABLISHED = '2017'
export const SITE_SERVICE_AREA = 'Southwest Montana'
export const SITE_URL = 'https://crownconstructionmt.com'
export const SITE_RENTALS_URL = 'https://crownrentalsmt.com'
export const SITE_MAP_LINK = 'https://www.google.com/maps/search/?api=1&query=2121+Garfield+St+Anaconda+MT+59711'
export const SITE_DESCRIPTION =
  'Crown Construction of Montana in Anaconda. Neal Warner builds foundations, slabs, flatwork, waterproofing, and site work across Southwest Montana. Call (406) 595-4472 for an estimate.'

export const SERVICES = [
  {
    title: 'Foundations & footings',
    description:
      'Crown Construction builds footings, formed walls, and rebar on residential sites, including mountain ground. The crew sets the wall square and puts the steel where the plan calls for it.',
  },
  {
    title: 'Slabs & flatwork',
    description:
      'Crown Construction pours garage slabs, pads, and flatwork. Tell us the pour date. We schedule the finish so the slab is not left open while the crew is on another job.',
  },
  {
    title: 'Waterproofing & drainage',
    description:
      'Perimeter waterproofing and drainage detail on foundation walls before backfill. The coating and drain keep water off the basement wall after the dirt goes back.',
  },
  {
    title: 'Site prep & cleanup',
    description:
      'Crown Construction clears the lot, supports the grade, hauls debris, and cleans up at the end of the job. The next crew, or you, can then work the lot.',
  },
  {
    title: 'Retaining & grade work',
    description:
      'Cuts, backfill, and retaining layout on sloped Southwest Montana lots. We shape the ground so the foundation and the slab sit on compacted fill.',
  },
  {
    title: 'Concrete demolition',
    description:
      'We break out and haul off old concrete slabs, driveways, foundations, and walls. That clears the site for the next pour.',
  },
  {
    title: 'Septic tank installation',
    description:
      'We excavate and install the septic tank to the plan and the inspection.',
  },
] as const

export type PortfolioStory = {
  id: string
  title: string
  town: string
  summary: string
  image?: string
  alt?: string
  supporting?: readonly string[]
}

/** Named jobs only — facts already stated elsewhere on the site. */
export const PORTFOLIO_STORIES: readonly PortfolioStory[] = [
  {
    id: 'hearst-library',
    title: 'Hearst Library plaza',
    town: 'Anaconda',
    summary:
      'Public concrete flatwork at Hearst Library plaza in Anaconda.',
    image: '/portfolio/library-clock-pad.webp',
    alt: 'Concrete flatwork pad in front of the historic library building',
    supporting: ['/portfolio/library-clock-close.webp', '/portfolio/hearst-library-plaza.webp'],
  },
  {
    id: 'lookout-pass',
    title: 'Lookout Pass parking area',
    town: 'Lookout Pass',
    summary:
      'Parking area at Lookout Pass for the Lolo National Forest.',
    image: '/portfolio/lookout-pass-after.webp',
    alt: 'Concrete pad, container, and tower at Lookout Pass',
    supporting: ['/portfolio/lookout-pass-before.webp'],
  },
] as const

export const PROJECTS = PORTFOLIO_STORIES

export const SERVICE_TOWNS = [
  { slug: 'anaconda', city: 'Anaconda', path: '/foundations-anaconda-mt/' },
  { slug: 'butte', city: 'Butte', path: '/foundations-butte-mt/' },
  { slug: 'deer-lodge', city: 'Deer Lodge', path: '/foundations-deer-lodge-mt/' },
  { slug: 'philipsburg', city: 'Philipsburg', path: '/foundations-philipsburg-mt/' },
] as const
