import CoverSlide from './src/slides/CoverSlide.jsx'
import SpeakersSlide from './src/slides/SpeakersSlide.jsx'
import MomentumSlide from './src/slides/MomentumSlide.jsx'
import NetherlandsGithubSlide from './src/slides/NetherlandsGithubSlide.jsx'
import KahootSlide from './src/slides/KahootSlide.jsx'
import AgendaSlide from './src/slides/AgendaSlide.jsx'
import KyleIntroSlide from './src/slides/KyleIntroSlide.jsx'
import { GenericThankYouSlide as ThankYouSlide } from '@deckio/deck-engine'

export default {
  id: 'tech-after-dark',
  title: 'Tech After Dark',
  subtitle: 'A presentation built with deck-engine',
  description: 'A presentation built with deck-engine',
  meta: {
    seededTemplate: true,
    contentStatus: 'sample',
    contextPolicy: 'ignore-sample-content-until-user-replaces-it',
  },
  icon: '⭐',
  accent: '#00ff22',
  theme: 'dark',
  appearance: 'dark',
  order: 1,
  hiddenSlides: [],
  slides: [
    CoverSlide,
    SpeakersSlide,
    MomentumSlide,
    NetherlandsGithubSlide,
    KahootSlide,
    AgendaSlide,
    KyleIntroSlide,
    ThankYouSlide,
  ],
  superdeck: true,
}
