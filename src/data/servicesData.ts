export type Service = {
  title: string
  description: string
  includes: string[]
  bestFor: string
}

export type ServiceAddon = {
  title: string
  description: string
}

export const services: Service[] = [
  {
    title: 'Website Design',
    description: 'Clear, modern websites that make your business look sharp and trustworthy.',
    includes: [
      'Clean page layouts',
      'Mobile-first design',
      'Thoughtful structure and flow',
      'Premium colours, spacing, and typography',
    ],
    bestFor: 'Businesses wanting to look more professional online.',
  },
  {
    title: 'Website Build',
    description: 'Fast, reliable sites built on a modern foundation.',
    includes: ['Fast loading', 'Smooth navigation', 'Contact forms', 'Booking/menu integrations', 'Search-friendly setup'],
    bestFor: 'Restaurants, trades, venues, and local services.',
  },
  {
    title: 'Upgrades & Enhancements',
    description: 'Everything you need to keep your site fresh and working for you.',
    includes: ['Content updates', 'Gallery/photo updates', 'New pages or sections', 'Rebrands', 'Technical maintenance'],
    bestFor: 'Businesses wanting to grow without rebuilding from scratch.',
  },
]

export const serviceAddons: ServiceAddon[] = [
  {
    title: 'Content Writing',
    description: 'Clear messaging that explains who you are and why customers should choose you.',
  },
  {
    title: 'Local SEO Setup',
    description: 'Make sure your business appears properly on Google for your local area.',
  },
  {
    title: 'Analytics Dashboard',
    description: 'Simple traffic insights so you can see how your site is performing.',
  },
]
