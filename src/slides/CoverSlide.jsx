import { Slide } from '@deckio/deck-engine'
import coverImage from '../../.github/attachments/attach-image-f87cab35-8c53-472b-aa4f-d77d9c54079a.png'
import styles from './CoverSlide.module.css'

export default function CoverSlide({ index }) {
  return (
    <Slide index={index} className={styles.cover}>
      <img
        className={styles.image}
        src={coverImage}
        alt="Microsoft and GitHub: Tech After Dark. Where developers meet, share and build."
      />
    </Slide>
  )
}
