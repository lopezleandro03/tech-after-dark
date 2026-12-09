// GitHub Innovation Graph: git_pushes.csv and repositories.csv, iso2_code=NL.
// Each row is [year, quarterly push events, quarter-end repository counts].
const byYear = [
  [2020, [1_374_704, 1_546_578, 1_239_749, 1_466_610], [1_467_690, 1_544_400, 1_607_196, 1_691_351]],
  [2021, [1_568_611, 1_563_283, 1_269_696, 1_606_152], [1_759_269, 1_860_790, 1_955_430, 2_073_746]],
  [2022, [1_658_322, 1_777_091, 1_558_975, 1_883_585], [2_187_182, 2_354_868, 2_449_171, 2_556_638]],
  [2023, [1_980_389, 2_126_697, 1_781_944, 2_112_864], [2_668_226, 2_838_995, 2_951_535, 3_067_901]],
  [2024, [2_208_366, 2_291_191, 2_019_062, 2_475_081], [3_160_788, 3_301_988, 3_422_888, 3_630_775]],
  [2025, [2_694_029, 3_054_457, 3_086_059, 3_767_050], [3_840_497, 4_075_915, 4_335_084, 4_589_009]],
  [2026, [4_823_331, 6_023_476], [4_796_752, 5_128_792]],
]

const quartersFor = (column) => byYear.flatMap(([year, ...series]) =>
  series[column].map((value, i) => ({ year, quarter: i + 1, value })),
)

export const netherlandsSeries = [
  { id: 'pushes', label: 'Git pushes', quarters: quartersFor(0) },
  { id: 'repositories', label: 'Repositories', quarters: quartersFor(1) },
]

export const netherlandsSources = {
  innovationGraph: 'https://innovationgraph.github.com/economies/nl',
  axisless: 'https://axisless.com/visualisations/github-developers/',
}
