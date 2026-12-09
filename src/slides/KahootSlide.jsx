import { BottomBar, Editable, Slide } from '@deckio/deck-engine'
import kahootLogo from '../data/logos/kahoot.svg'
import prizes from '../../.github/attachments/attach-image-d6d3772e-dbb5-4022-8a33-81075a076550.png'
import styles from './KahootSlide.module.css'

export default function KahootSlide({ index }) {
  return (
    <Slide index={index} className={styles.kahoot}>
      <div className="accent-bar" aria-hidden="true" />
      <div className={`orb ${styles.limeGlow}`} aria-hidden="true" />
      <div className={`orb ${styles.violetGlow}`} aria-hidden="true" />

      <div className={`${styles.body} content-frame content-gutter`}>
        <header className={styles.header}>
          <div className={styles.identity}>
            <Editable as="p" id="kahoot.title" className={styles.kicker}>Live quiz</Editable>
            <h1 className={styles.wordmark}>
              <img src={kahootLogo} alt="Kahoot!" />
            </h1>
          </div>
          <div className={styles.time}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="8.5" />
              <path d="M12 7.5V12l3 2" />
            </svg>
            <Editable as="span" id="kahoot.time">20:30–20:45</Editable>
          </div>
          <aside className={styles.wifi}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 9a14 14 0 0 1 18 0M6.5 12.5a8.5 8.5 0 0 1 11 0m-7.5 3.4a3.1 3.1 0 0 1 4 0M12 19h.01" />
            </svg>
            <div>
              <Editable as="h2" id="kahoot.wifi.title">Wi-Fi information</Editable>
              <Editable as="p" id="kahoot.wifi.details">Connect before the quiz starts.</Editable>
            </div>
          </aside>
        </header>

        <figure className={styles.gallery}>
          <figcaption className={styles.caption}>
            <Editable as="span" id="kahoot.prizes.title">Prizes up for grabs</Editable>
          </figcaption>
          <div className={styles.frame}>
            <img
              src={prizes}
              alt="Prize lineup: keyboards, a blue robot figurine, an Octocat plush, playing cards, a GitHub cap, a GitHub hoodie, and colorful GitHub artwork."
            />
          </div>
        </figure>
      </div>

      <BottomBar text={<Editable as="span" id="kahoot.footer" className={styles.footer}>Tech After Dark</Editable>} />
    </Slide>
  )
}
