export const EMAIL = 'haneul.kim@example.com'

export const navItems = [
  { id: 'hero', label: '소개' },
  { id: 'interests', label: '관심사' },
  { id: 'projects', label: '프로젝트' },
  { id: 'contact', label: '연락하기' },
] as const

export const profileFacts = [
  { label: '이름', value: '김하늘 (가상)' },
  { label: '학교', value: '한빛대학교 (가상)' },
  { label: '전공', value: '데이터사이언스학과 3학년' },
  { label: '관심 분야', value: '데이터 분석 · AI · 웹 서비스' },
]

export type InterestIcon = 'chart' | 'ai' | 'web'

export const interests: { icon: InterestIcon; title: string; body: string }[] = [
  {
    icon: 'chart',
    title: '데이터 분석 및 시각화',
    body: '흩어진 데이터를 정리하고 분석해 의미 있는 패턴을 찾고, 누구나 한눈에 이해할 수 있는 그래프로 표현하는 과정을 좋아합니다.',
  },
  {
    icon: 'ai',
    title: '인공지능(AI) 활용',
    body: '머신러닝과 AI 도구를 실제 문제에 어떻게 적용할 수 있을지 고민하며, 분석 결과를 더 나은 의사결정으로 연결하는 방법을 공부합니다.',
  },
  {
    icon: 'web',
    title: '웹 서비스 기획 및 개발',
    body: '분석으로 얻은 인사이트가 보고서에 머물지 않도록, 사용자가 직접 경험할 수 있는 웹 서비스로 기획하고 구현하는 데 관심이 있습니다.',
  },
]

export type Project = {
  id: string
  pill: string
  meta: string
  title: string
  summary: [string, string]
  problem: string
  methods: string[]
  result: string
}

export const projects: Project[] = [
  {
    id: 'detail-clustering',
    pill: '군집 분석',
    meta: 'K-means · PCA',
    title: '소비습관 기반 사용자 군집 분석',
    summary: [
      'K-means와 PCA를 활용하여 소비 유형을 분류한 프로젝트입니다.',
      '군집별로 사용자의 소비 특성을 비교하고 해석했습니다.',
    ],
    problem:
      '사용자마다 소비 패턴이 다르지만 이를 몇 가지 유형으로 묶어 이해하기는 어렵다는 점에서 출발했습니다.',
    methods: [
      '소비 항목별 데이터 정제 및 정규화',
      'PCA로 차원을 축소해 주요 축 파악',
      'K-means로 사용자 군집 분류',
    ],
    result:
      '군집별 소비 특성을 시각화해 비교했고, 분석 결과를 사람이 이해할 수 있는 언어로 해석하는 과정의 중요성을 배웠습니다.',
  },
  {
    id: 'detail-commerce',
    pill: '지역 데이터 분석',
    meta: '상권 · 지역 상품',
    title: '지역 상권 데이터 분석',
    summary: [
      '지역 상품 및 상권 데이터를 수집하고 분석한 프로젝트입니다.',
      '이를 바탕으로 지역 경제 활성화 가능성을 탐색했습니다.',
    ],
    problem:
      '지역 상품과 상권이 가진 잠재력을 데이터로 확인할 수 있을지 궁금했던 것에서 시작했습니다.',
    methods: [
      '지역 상품 및 상권 데이터 수집',
      '업종·지역별로 데이터 정리 및 비교',
      '분포와 추이를 시각화해 특징 탐색',
    ],
    result:
      '데이터를 통해 지역 경제 활성화의 가능성을 탐색했고, 분석 전에 좋은 질문을 세우는 것이 얼마나 중요한지 체감했습니다.',
  },
]
