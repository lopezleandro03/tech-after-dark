import { useLayoutEffect, useRef, useState } from 'react'
import { BottomBar, Editable, EditableList, Slide, useSlides } from '@deckio/deck-engine'
import styles from './MomentumSlide.module.css'

// All values are in millions. Bar heights are proportional within each group.
const metrics = [
  { id: 'pushes', title: 'Pushes', values: [5200, 6700, 17900], peak: 89.5 },
  { id: 'commits', title: 'Commits', values: [10000, 12900, 34300], peak: 89.5 },
  { id: 'actions', title: 'Actions jobs', values: [8000, 14000, 45400], peak: 89.5 },
  { id: 'pull-requests', title: 'Merged pull requests', values: [402, 538, 1300], peak: 76.3 },
]

function Bar({ metric, year, slot, animate = false, active = false }) {
  const barRef = useRef(null)
  const [progress, setProgress] = useState(null)
  const value = metric.values[slot]
  const label = value >= 1000 ? `${(value / 1000).toFixed(1)}B` : `${value}M`
  const field = `momentum.metrics.${metric.id}.${year}`
  const height = (value / Math.max(...metric.values)) * metric.peak

  useLayoutEffect(() => {
    const animation = animate && active && barRef.current?.getAnimations()[0]
    if (!animation) {
      setProgress(null)
      return
    }

    // Read the same animation clock that grows the bar.
    let frame
    function tick() {
      const fraction = animation.effect.getComputedTiming().progress ?? 1
      if (fraction >= 1) {
        setProgress(null)
        return
      }
      setProgress(fraction)
      frame = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(frame)
  }, [active, animate])

  const currentMillions = Math.floor(value * (progress ?? 1))
  const runningLabel = currentMillions >= 1000
    ? `${(Math.floor(currentMillions / 10) / 100).toFixed(2)}B`
    : `${currentMillions}M`

  return (
    <div className={styles.column} data-period={slot}>
      <div className={styles.plot}>
        <div
          ref={barRef}
          className={`${styles.bar} ${animate ? styles.build : ''}`}
          style={{ '--bar-height': `${height}%` }}
        >
          {progress === null ? (
            <Editable as="span" id={`${field}.value`} className={styles.value}>{label}</Editable>
          ) : (
            <span className={styles.value}>{runningLabel}</span>
          )}
        </div>
      </div>
      <Editable as="span" id={`${field}.year`} className={styles.year}>{year}</Editable>
    </div>
  )
}

export default function MomentumSlide({ index }) {
  const { current } = useSlides()

  return (
    <Slide index={index} className={styles.momentum}>
      <div className="accent-bar" aria-hidden="true" />
      <div className={`orb ${styles.orb1}`} aria-hidden="true" />
      <div className={`orb ${styles.orb2}`} aria-hidden="true" />

      <div className={`${styles.body} content-frame content-gutter`}>
        <header className={styles.banner}>
          <div className={styles.heading}>
            <Editable as="h1" id="momentum.title" className={styles.title}>The year of momentum</Editable>
            <Editable as="p" id="momentum.subtitle" className={styles.subtitle}>
              Pushes, commits, actions jobs, and merged pull requests, 2024 to 2026
            </Editable>
          </div>
          <svg className={styles.terminal} viewBox="0 0 100 100" aria-hidden="true">
            <path d="m19 22 28 28-28 28m34-6h29" />
          </svg>
          <svg className={styles.ribbon} viewBox="0 0 110 100" aria-hidden="true">
            <path d="M-1 34a25 25 0 1 1 0 49M24 39l12-12a26 26 0 0 1 37 0l47 46" />
          </svg>
        </header>

        <EditableList
          id="momentum.metrics"
          items={metrics}
          keyOf={(metric) => metric.id}
          className={styles.metrics}
          itemClassName={styles.metric}
        >
          {(metric) => (
            <section className={styles.group} data-metric={metric.id}>
              <Editable as="h2" id={`momentum.metrics.${metric.id}.title`} className={styles.category}>
                {metric.title}
              </Editable>
              <div className={styles.bars}>
                <Bar metric={metric} year="2024" slot={0} />
                <Bar metric={metric} year="2025" slot={1} />
                <Bar metric={metric} year="2026" slot={2} animate active={current === index} />
              </div>
            </section>
          )}
        </EditableList>
      </div>

      <BottomBar text={
        <Editable as="span" id="momentum.footer" className={styles.footnote}>
          Includes public and private repositories. Each year is the 12 months ending September 30. Bars are scaled within each category.
        </Editable>
      } />
    </Slide>
  )
}
