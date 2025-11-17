import spaceviewerImg from '@/assets/images/Portfolio/SpaceViewerShowcase.png'
import darkpeakImg from '@/assets/images/Portfolio/DarkPeakLandscapingShowcase.png'
import placeholderImg from '@/assets/images/concept-placeholder.png'

export type Project = {
  category: string
  title: string
  subtitle: string
  challenge: string
  solution: string[]
  outcome: string
  image?: string
  link?: string
}

export const projects: Project[] = [
  {
    category: 'Aerospace Intelligence',
    title: 'SPACEVIEWER',
    subtitle: 'High-contrast interface for deep-space image exploration.',
    challenge:
      'SpaceViewer needed a fast, modern interface for browsing JWST/NASA images without overwhelming users. The goal was to keep the UI clean while supporting metadata, zooming and layered visuals.',
    solution: [
      'React + TypeScript architecture',
      'High-contrast, dark UI',
      'Interactive metadata overlays',
      'Smooth image navigation and zoom',
      'Mobile responsive design',
    ],
    outcome:
      'A clean, intuitive interface that makes complex imagery approachable. Strong demonstration of modern frontend engineering and visual clarity.',
    image: spaceviewerImg,
    link: 'https://spaceviewer.vercel.app/',
  },
  {
    category: 'Local Services',
    title: 'DARK PEAK LANDSCAPING',
    subtitle: 'Premium online presence for a High Peak landscaping service.',
    challenge:
      'The client relied entirely on Facebook, limiting trust and enquiry quality. They needed a proper digital presence that matched the quality of their work.',
    solution: [
      'Multi-page website',
      'Service breakdown',
      'Before/after gallery system',
      'Clear mobile navigation',
      'Light, effective SEO',
      'Strong call-to-action structure',
    ],
    outcome:
      'A significantly more professional online presence, better enquiries, and a platform they can grow with.',
    image: darkpeakImg,
    link: 'https://dark-peak-landscaping.vercel.app/',
  },
  {
    category: 'Your Launch',
    title: 'FUTURE COLLABORATION',
    subtitle: 'Reserved slot for a flagship build.',
    challenge:
      'This slot showcases availability for a larger-scale, high-precision custom project.',
    solution: ['A minimal placeholder project demonstrating capacity and vision.'],
    outcome: 'Signals readiness for premium, bespoke collaborations.',
    image: placeholderImg,
  },
]
