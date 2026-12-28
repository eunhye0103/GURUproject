export const NAME = '최은혜'

// 실습용 예시 주소: example.com은 메일을 받을 수 없는 예약 도메인이라 실제 개인 이메일이 노출되지 않습니다.
export const EMAIL = 'contact@example.com'

export const navItems = [
  { id: 'hero', label: '소개' },
  { id: 'interests', label: '관심사' },
  { id: 'projects', label: '프로젝트' },
  { id: 'contact', label: '연락하기' },
] as const

export const profileFacts = [
  { label: '이름', value: NAME },
  { label: '학교', value: '서울여자대학교' },
  { label: '전공', value: '데이터사이언스학과 3학년' },
  { label: '관심 분야', value: '데이터 분석 · 인공지능 · 웹 서비스 개발' },
]

export type InterestIcon = 'chart' | 'ai' | 'web'

export const interests: { icon: InterestIcon; title: string; body: string }[] = [
  {
    icon: 'chart',
    title: '데이터 분석',
    body: '흩어진 데이터를 정리하고 분석해 의미 있는 패턴을 찾고, 한눈에 이해할 수 있는 시각화로 표현하는 과정에 관심이 많습니다.',
  },
  {
    icon: 'ai',
    title: '인공지능',
    body: '머신러닝과 AI를 실제 문제에 어떻게 적용할 수 있을지 고민하며, 분석 결과를 더 나은 의사결정으로 연결하는 방법을 공부하고 있습니다.',
  },
  {
    icon: 'web',
    title: '웹 서비스 개발',
    body: '분석으로 얻은 인사이트를 사용자가 직접 경험할 수 있는 웹 서비스로 만드는 방법에 관심을 가지고 배우고 있습니다.',
  },
]

export type Project = {
  id: string
  pill: string
  meta: string
  title: string
  summary: [string, string]
  overview: string
  analysis: string[]
  tech: string[]
}

export const projects: Project[] = [
  {
    id: 'detail-clustering',
    pill: '군집 분석',
    meta: 'K-means · PCA',
    title: '소비습관 기반 소비자 군집 분석',
    summary: [
      'K-means 군집 분석으로 소비 패턴을 분석해 4가지 소비 유형으로 분류했습니다.',
      'PCA를 활용해 데이터를 시각화하고 군집별 특성을 분석했습니다.',
    ],
    overview:
      'K-means 군집 분석을 활용하여 소비자의 소비 패턴을 분석하고 4가지 소비 유형으로 분류한 프로젝트입니다.',
    analysis: [
      'K-means 군집 분석으로 소비자를 4가지 소비 유형으로 분류',
      'PCA를 활용한 데이터 시각화',
      '군집별 소비 특성 분석',
    ],
    tech: ['Python', 'K-means', 'PCA', '데이터 시각화'],
  },
  {
    id: 'detail-childcare',
    pill: '캡스톤디자인',
    meta: '머신러닝 · 예측 모델링',
    title: '머신러닝 기반 국공립 어린이집 정원충족률 예측',
    summary: [
      '2021~2025년 서울시 성북구 국공립 어린이집 데이터로 시설별 정원충족률을 예측했습니다.',
      '시설·운영 변수를 분석하고 머신러닝 모델로 어린이집 이용 수준을 예측했습니다.',
    ],
    overview:
      '2021~2025년 서울시 성북구 국공립 어린이집 데이터를 활용하여 시설별 정원충족률을 예측한 캡스톤디자인 프로젝트입니다.',
    analysis: [
      '시설 및 운영 관련 변수 분석',
      '머신러닝 모델을 활용한 어린이집 이용 수준 예측',
      '향후 어린이집 운영 및 공급계획 수립에 활용할 수 있는 기초자료 제시',
    ],
    tech: ['Python', '데이터 전처리', '머신러닝', '예측 모델링'],
  },
]
