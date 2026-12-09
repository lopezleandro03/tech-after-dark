import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import kylePortrait from '../../.github/attachments/attach-image-63344fc5-1b4b-49cb-8e15-31f75494dca2.png'
import martaPortrait from '../../.github/attachments/attach-image-13f4df25-6191-44da-837a-8372d9678414.png'
import pascalPortrait from '../../.github/attachments/attach-image-b452d269-e9c6-4508-a16f-91054be0f019.png'
import sennaPortrait from '../../.github/attachments/attach-image-f72edaf3-1caf-4eef-bdb3-154701164a37.png'
import leandroPortrait from '../../.github/attachments/attach-image-c6e37696-ced4-4f04-be25-c3db9cf471ec.png'
import julienPortrait from '../../.github/attachments/attach-image-75a7b97c-58f0-4de4-abdc-623963bcb0b8.png'
import styles from './AgendaSlide.module.css'

const sessions = [
  {
    id: 'welcome',
    time: '19:00–19:15',
    title: 'Welcome & opening remarks',
    speaker: 'Kyle Daigle',
    portrait: kylePortrait,
  },
  {
    id: 'github',
    time: '19:15–19:40',
    title: "What's new from GitHub",
    speaker: 'Marta Lacasta Teixidó',
    portrait: martaPortrait,
  },
  {
    id: 'chopin',
    time: '19:40–20:05',
    title: 'Chopin by GitHub Next',
    speaker: 'Pascal van der Heiden',
    portrait: pascalPortrait,
  },
  {
    id: 'copilot',
    time: '20:05–20:30',
    title: 'Supercharge Copilot Code Review with Custom Review Instructions',
    speaker: 'Senna Parsa',
    portrait: sennaPortrait,
  },
  {
    id: 'trivia',
    time: '20:30–20:45',
    title: 'Closing trivia & prizes',
    portrait: leandroPortrait,
    portraitAlt: 'Leandro Lopez',
    cohostPortrait: julienPortrait,
    cohostAlt: 'Julien Bichon',
  },
  {
    id: 'networking',
    time: '20:45–22:00',
    title: 'Wrap-up & networking',
  },
]

export default function AgendaSlide({ index }) {
  return (
    <Slide index={index} className={styles.agenda}>
      <div className="accent-bar" aria-hidden="true" />
      <div className={`orb ${styles.topGlow}`} aria-hidden="true" />
      <div className={`orb ${styles.bottomGlow}`} aria-hidden="true" />

      <div className={`${styles.body} content-frame content-gutter`}>
        <Editable as="h1" id="agenda.title" className={styles.title}>Agenda</Editable>
        <EditableList
          id="agenda.sessions"
          items={sessions}
          keyOf={(session) => session.id}
          className={styles.schedule}
          itemClassName={styles.item}
        >
          {(session) => {
            const field = `agenda.sessions.${session.id}`
            return (
              <article className={styles.session}>
                <Editable as="span" id={`${field}.time`} className={styles.time}>{session.time}</Editable>
                <div className={styles.description}>
                  <Editable as="span" id={`${field}.title`}>{session.title}</Editable>
                  {session.speaker && (
                    <>
                      <span className={styles.separator} aria-hidden="true">•</span>
                      <Editable as="span" id={`${field}.speaker`}>{session.speaker}</Editable>
                    </>
                  )}
                </div>
                {session.portrait && (
                  <div className={styles.portraits}>
                    <img src={session.portrait} alt={session.portraitAlt ?? ''} />
                    {session.cohostPortrait && <img src={session.cohostPortrait} alt={session.cohostAlt} />}
                  </div>
                )}
              </article>
            )
          }}
        </EditableList>
      </div>

      <BottomBar text={<Editable as="span" id="agenda.footer" className={styles.footer}>Tech After Dark</Editable>} />
    </Slide>
  )
}
