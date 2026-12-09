import { BottomBar, Editable, Slide } from '@deckio/deck-engine'
import portraitSource from '../../.github/attachments/attach-image-9a600be1-a4e0-4a18-8b71-f65e35820177.png'
import styles from './KyleIntroSlide.module.css'

export default function KyleIntroSlide({ index }) {
  return (
    <Slide index={index} className={styles.intro}>
      <div className="accent-bar" aria-hidden="true" />
      <div className={`orb ${styles.topGlow}`} aria-hidden="true" />
      <div className={`orb ${styles.bottomGlow}`} aria-hidden="true" />

      <div className={`${styles.body} content-frame content-gutter`}>
        <div className={styles.copy}>
          <Editable as="h1" id="kyleIntro.name" className={styles.name}>Kyle Daigle</Editable>
          <div className={styles.roles}>
            <p>
              <Editable as="span" id="kyleIntro.githubRoleLabel">Chief Operating Officer</Editable>
              {', '}
              <Editable as="span" id="kyleIntro.githubCompany" className={styles.company}>GitHub</Editable>
            </p>
            <p>
              <Editable as="span" id="kyleIntro.microsoftRoleLabel">Chief Marketing Officer of Developer</Editable>
              {', '}
              <Editable as="span" id="kyleIntro.microsoftCompany" className={styles.company}>Microsoft</Editable>
            </p>
          </div>
        </div>
        <div className={styles.portrait}>
          <img src={portraitSource} alt="" />
        </div>
      </div>

      <BottomBar text={<Editable as="span" id="kyleIntro.footer" className={styles.footer}>Tech After Dark</Editable>} />
    </Slide>
  )
}
