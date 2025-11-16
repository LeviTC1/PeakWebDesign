export type TierId = 'launch' | 'growth' | 'peak'

export interface PricingTier {
  id: TierId
  label: string
  price: string
  description: string
  highlight?: boolean
  footnote?: string
  features: string[]
}

export type ComparisonMetric = {
  label: string
  values: Record<TierId, string | boolean>
}

export interface AddonPlan {
  title: string
  price: string
  description: string
}

export const pricingTiers: PricingTier[] = [
  {
    id: 'launch',
    label: 'Launch',
    price: '£400 flat',
    description: 'A clean, modern website perfect for pubs, restaurants, sole traders, barbers, cafés, and local venues.',
    features: [
      '1–4 page website',
      'Home, Services/Menu, Gallery, Contact',
      'Mobile-optimised',
      'Baseline SEO',
      'Analytics setup',
      'One refinement cycle',
      'Domain & hosting setup guidance',
    ],
  },
  {
    id: 'growth',
    label: 'Growth',
    price: '£800',
    description: 'A more complete, structured website ideal for growing businesses that need more depth and features.',
    features: [
      '5–7 pages',
      'Clear service breakdown',
      'SEO + schema for menus, hours, location etc',
      '2 refinement cycles',
      'Optional blog',
      'Booking/menu integrations',
      'Google Maps & structured business data',
    ],
  },
  {
    id: 'peak',
    label: 'Peak',
    price: '£1500',
    description: 'A bespoke, high-end website with custom features, advanced structure, automation and full content control.',
    features: [
      'Multi-page / custom site',
      'Custom components',
      'Premium SEO + strategy',
      'Unlimited refinements within scope',
      'API integrations & advanced forms',
      'Full headless CMS',
      'Priority support + Loom training videos',
    ],
  },
]

export const comparisonMatrix: ComparisonMetric[] = [
  {
    label: 'Pages included',
    values: { launch: '1–4 pages', growth: '5–7 pages', peak: 'Multi-page / custom site' },
  },
  {
    label: 'SEO level',
    values: {
      launch: 'Baseline SEO',
      growth: 'SEO + schema for menus, hours, location etc',
      peak: 'Premium SEO + strategy',
    },
  },
  {
    label: 'Refinements',
    values: { launch: 'One refinement cycle', growth: '2 refinement cycles', peak: 'Unlimited refinements within scope' },
  },
  {
    label: 'Integrations',
    values: {
      launch: 'Analytics setup',
      growth: 'Booking/menu + Google Maps',
      peak: 'API integrations & advanced forms',
    },
  },
  {
    label: 'CMS option',
    values: { launch: false, growth: 'Optional blog', peak: 'Full headless CMS' },
  },
  {
    label: 'Support',
    values: {
      launch: 'Domain & hosting setup guidance',
      growth: 'Project support + documentation',
      peak: 'Priority support + Loom training videos',
    },
  },
]

export const maintenancePlans: AddonPlan[] = [
  {
    title: 'Maintenance Plan',
    price: '£10/month',
    description: 'Ongoing technical upkeep, updates and reliability monitoring.',
  },
  {
    title: 'Small Content Update',
    price: '£40',
    description: 'Quick edits like swapping images, updating menus, changing prices, adding photos.',
  },
  {
    title: 'Full Rebrand Pass',
    price: '£120',
    description: 'Refresh your website with updated colours, fonts, branding or layout tweaks.',
  },
]
