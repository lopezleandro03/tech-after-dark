import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import { netherlandsSeries, netherlandsSources } from '../data/netherlandsGithub.js'
import momentumStyles from './MomentumSlide.module.css'
import styles from './NetherlandsGithubSlide.module.css'

// Both charts use the same quarterly spacing and the same 1–6.5M scale.
const plot = { width: 740, height: 385, left: 58, right: 720, top: 12, bottom: 343 }
const min = 1_000_000
const max = 6_500_000
const tickValues = [1, 2, 3, 4, 5, 6]
const toY = (value) => plot.bottom - (value - min) / (max - min) * (plot.bottom - plot.top)
const quarterLabel = ({ year, quarter }) => `Q${quarter} ${year}`
const millions = (value) => `${(value / 1_000_000).toFixed(2)}M`
const formatCount = new Intl.NumberFormat('en-US')
const coordinates = (points) => points.map(({ x, y }) => `${x},${y}`).join(' ')

function TrendChart({ series }) {
  const points = series.quarters.map((point, i) => ({
    ...point,
    x: plot.left + i / (series.quarters.length - 1) * (plot.right - plot.left),
    y: toY(point.value),
  }))
  const latest = points.at(-1)
  const yearAgoIndex = points.findIndex(({ year, quarter }) => year === latest.year - 1 && quarter === latest.quarter)
  const yearAgo = points[yearAgoIndex]
  const change = Math.round((latest.value / yearAgo.value - 1) * 100)
  const field = `netherlands.charts.${series.id}`
  const comparison = `${millions(yearAgo.value)} → ${millions(latest.value)}`
  const period = `${quarterLabel(yearAgo)} → ${quarterLabel(latest)}`

  return (
    <figure className={styles.chart} data-series={series.id}>
      <figcaption className={styles.summary}>
        <div>
          <Editable as="h2" id={`${field}.label`} className={styles.label}>{series.label}</Editable>
          <Editable as="p" id={`${field}.comparison`} className={styles.comparison}>{comparison}</Editable>
        </div>
        <div className={styles.kpi}>
          <Editable as="p" id={`${field}.growth`} className={styles.change}>{`+${change}%`}</Editable>
          <Editable as="p" id={`${field}.period`} className={styles.period}>{period}</Editable>
        </div>
      </figcaption>

      <svg
        className={styles.plot}
        viewBox={`0 0 ${plot.width} ${plot.height}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={`${series.label} in the Netherlands by quarter, ${quarterLabel(points[0])} to ${quarterLabel(latest)}. ${comparison} from ${quarterLabel(yearAgo)} to ${quarterLabel(latest)}, up ${change}% year over year.`}
      >
        <rect className={styles.recentBand} x={yearAgo.x} y={plot.top}
          width={plot.right - yearAgo.x} height={plot.bottom - plot.top} />

        {tickValues.map((tick) => {
          const y = toY(tick * 1_000_000)
          return (
            <g key={tick}>
              <line
                className={tick === 1 ? styles.baseline : styles.gridline}
                x1={plot.left} x2={plot.right} y1={y} y2={y}
              />
              <text className={styles.axisLabel} x={plot.left - 12} y={y}
                textAnchor="end" dominantBaseline="middle">
                {tick}M
              </text>
            </g>
          )
        })}

        {points.map(({ year, quarter, x }) => (
          <g key={`${year}-${quarter}`}>
            <line className={styles.tick} x1={x} x2={x}
              y1={plot.bottom} y2={plot.bottom + (quarter === 1 ? 8 : 4)} />
            {quarter === 1 && (
              <text className={styles.axisLabel} x={x} y={plot.bottom + 30} textAnchor="middle">{year}</text>
            )}
          </g>
        ))}

        <polyline className={styles.history} points={coordinates(points.slice(0, yearAgoIndex + 1))} />
        <polyline className={styles.recent} points={coordinates(points.slice(yearAgoIndex))} />

        {points.map((point, i) => (
          <circle
            key={`${point.year}-${point.quarter}`}
            className={i >= yearAgoIndex ? styles.recentDot : styles.dot}
            cx={point.x} cy={point.y}
            r={point === latest ? 7.5 : point === yearAgo ? 6 : i > yearAgoIndex ? 4.5 : 3.2}
          >
            <title>{`${quarterLabel(point)}: ${formatCount.format(point.value)} ${series.label.toLowerCase()}`}</title>
          </circle>
        ))}
      </svg>
    </figure>
  )
}

export default function NetherlandsGithubSlide({ index }) {
  return (
    <Slide index={index} className={styles.netherlands}>
      <div className="accent-bar" aria-hidden="true" />
      <div className={`orb ${styles.orb1}`} aria-hidden="true" />
      <div className={`orb ${styles.orb2}`} aria-hidden="true" />

      <div className={`${styles.body} content-frame content-gutter`}>
        <header className={momentumStyles.banner}>
          <div className={momentumStyles.heading}>
            <Editable as="h1" id="netherlands.welcome" className={momentumStyles.title}>Welkom, Nederland.</Editable>
            <Editable as="p" id="netherlands.edition" className={momentumStyles.subtitle}>
              Tech After Dark · First Dutch edition
            </Editable>
          </div>
          <svg className={momentumStyles.terminal} viewBox="0 0 100 100" aria-hidden="true">
            <path d="m19 22 28 28-28 28m34-6h29" />
          </svg>
          <svg className={momentumStyles.ribbon} viewBox="0 0 110 100" aria-hidden="true">
            <path d="M-1 34a25 25 0 1 1 0 49M24 39l12-12a26 26 0 0 1 37 0l47 46" />
          </svg>
        </header>

        <div className={styles.sheet}>
          <section className={styles.rankCallout}>
            <Editable as="strong" id="netherlands.rank" className={styles.rank}>#1</Editable>
            <div>
              <Editable as="h2" id="netherlands.rankLabel" className={styles.rankLabel}>
                In the world for GitHub accounts per capita
              </Editable>
              <Editable as="p" id="netherlands.rankDetail" className={styles.rankDetail}>
                121.5 accounts per 1,000 residents · 144 countries compared · Q1 2026
              </Editable>
            </div>
          </section>

          <EditableList
            id="netherlands.charts"
            items={netherlandsSeries}
            keyOf={(series) => series.id}
            className={styles.charts}
            itemClassName={styles.chartItem}
          >
            {(series) => <TrendChart series={series} />}
          </EditableList>
        </div>
      </div>

      <BottomBar text={
        <span className={styles.sources}>
          <a href={netherlandsSources.innovationGraph} target="_blank" rel="noreferrer">
            <Editable as="span" id="netherlands.sources.github">GitHub Innovation Graph</Editable>
          </a>
          <span aria-hidden="true"> · </span>
          <a href={netherlandsSources.axisless} target="_blank" rel="noreferrer">
            <Editable as="span" id="netherlands.sources.axisless">Axisless (accounts per capita)</Editable>
          </a>
          <span aria-hidden="true"> · </span>
          <Editable as="span" id="netherlands.charts.note">
            Pushes count events during the quarter; repositories are quarter-end totals.
          </Editable>
        </span>
      } />
    </Slide>
  )
}
