import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import leandroPortrait from '../../.github/attachments/attach-image-c6e37696-ced4-4f04-be25-c3db9cf471ec.png'
import julienPortrait from '../../.github/attachments/attach-image-75a7b97c-58f0-4de4-abdc-623963bcb0b8.png'
import styles from './SpeakersSlide.module.css'

const speakers = [
  {
    id: 'leandro-lopez',
    name: 'Leandro Lopez',
    role: 'Sr. Solution Engineering Lead',
    company: 'Microsoft',
    portrait: leandroPortrait,
  },
  {
    id: 'julien-bichon',
    name: 'Julien Bichon',
    role: 'Go To Market Manager',
    company: 'Microsoft',
    portrait: julienPortrait,
  },
]

export default function SpeakersSlide({ index }) {
  return (
    <Slide index={index} className={styles.speakers}>
      <div className="accent-bar" aria-hidden="true" />
      <div className={`orb ${styles.topGlow}`} aria-hidden="true" />
      <div className={`orb ${styles.bottomGlow}`} aria-hidden="true" />

      <div className={`${styles.body} content-frame content-gutter`}>
        <EditableList
          id="speakers.people"
          items={speakers}
          keyOf={(speaker) => speaker.id}
          className={styles.people}
          itemClassName={styles.item}
        >
          {(speaker) => (
            <article className={styles.profile}>
              <div className={styles.copy}>
                <Editable as="h2" id={`speakers.people.${speaker.id}.name`} className={styles.name}>
                  {speaker.name}
                </Editable>
                <Editable as="p" id={`speakers.people.${speaker.id}.role`} className={styles.role}>
                  {speaker.role}
                </Editable>
                <Editable as="p" id={`speakers.people.${speaker.id}.company`} className={styles.company}>
                  {speaker.company}
                </Editable>
              </div>
              <img className={styles.portrait} src={speaker.portrait} alt="" />
            </article>
          )}
        </EditableList>
      </div>

      <BottomBar text={<span aria-hidden="true" />} />
    </Slide>
  )
}
