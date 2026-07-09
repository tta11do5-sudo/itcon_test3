import { CompanyHistory, Product, BoardPost, SiteConfig } from './types';

export const defaultCompanyHistories: CompanyHistory[] = [
  {
    id: 'h-1',
    year: '2018',
    title: 'KT매니지드 사업 협정',
    description: '정보통신공사업 등록, 특허 출원중'
  },
  {
    id: 'h-2',
    year: '2012',
    title: 'HP 채널 파트너 등록',
    description: '연구 개발 전담부서 와이즈기가 NAS 총판계약'
  },
  {
    id: 'h-3',
    year: '2010',
    title: '통신판매업 신고, 소프트웨어 사업자 등록',
    description: '비즈니스 모델 다각화 및 소프트웨어 전문 공급 체계 마련'
  },
  {
    id: 'h-4',
    year: '2008',
    title: '벤처기업인증',
    description: 'Dell International 시스템 통합 사업지 지정, Fortinet Korea 협력사 계약'
  },
  {
    id: 'h-5',
    year: '2007',
    title: '주식회사 아이티콘 설립',
    description: '정예 서버 엔지니어 5인으로 시작하여 경원대학교 창업센터에서 본사 설립 및 데이터 전담 유지보수 개시'
  }
];

export const defaultProducts: Product[] = [
  {
    id: 'p-1',
    category: 'redundancy',
    name: 'ITCON High-Availability (HA)',
    title: '무중단 서비스를 위한 최첨단 이중화 솔루션',
    summary: '서버 및 스토리지 장애 발생 시 실시간 실시간 페일오버(Failover)를 통해 서비스 무중단을 보장합니다.',
    description: 'ITCON HA는 비즈니스 연속성 계획(BCP)의 핵심 솔루션입니다. 주 서버와 대기 서버 간의 실시간 데이터 동기화, 네트워크 상태 상시 감시 및 자동 전환 엔진을 탑재하여 시스템 엔지니어 부재 시에도 5초 이내에 서비스를 정상 복구합니다.',
    features: [
      '실시간 양방향/단방향 파일 및 블록 레벨 복제 (Data Replication)',
      '장애 발생 시 5초 이내 완전 자동 페일오버 (Failover) 보장',
      '웹 기반 직관적인 통합 대시보드로 시스템 상태 모니터링',
      'Windows, Linux 등 다양한 이기종 OS 환경 지원',
      '전용 네트워크 대역폭 제한 및 암호화 전송 보안'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'p-2',
    category: 'doc_central',
    name: 'ITCON CloudDocs',
    title: '정보 유출 방지 및 협업을 위한 차세대 문서중앙화',
    summary: '개인 PC에 문서 저장을 금지하고, 모든 기업 문서를 중앙 서버에 안전하게 통합 관리합니다.',
    description: 'ITCON CloudDocs는 사내 중요 자산인 도면, 소스코드, 계약서 등 모든 디지털 자산을 중앙 집중화하는 강력한 보안 협업 플랫폼입니다. 랜섬웨어 등 외부 공격 차단은 물론, 승인 후 반출 메커니즘을 통해 완벽한 정보 자산 유출 방지를 실현합니다.',
    features: [
      '개인 PC 저장 원천 금지 및 드라이브 가상화 기술 적용',
      '랜섬웨어 사전 차단 및 실시간 파일 버전 백업/복원',
      '문서 편집 시 실시간 동시 협업 및 전용 메신저 연동',
      '상세 사용자 권한 제어 (읽기, 쓰기, 인쇄, 캡처, 외부 반출)',
      '모든 문서 접근 로그 및 감사(Audit) 보고서 제공'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'p-3',
    category: 'storage',
    name: 'ITCON SAN/NAS Storage',
    title: '대용량 데이터 고성능 분산 스토리지',
    summary: '유연한 확장성과 초고속 입출력을 보장하는 하이브리드 서버 스토리지 플랫폼입니다.',
    description: '기업의 방대한 비정형 데이터를 원활히 처리하기 위한 고성능 스토리지입니다. SSD 캐싱 기술과 지능형 티어링으로 비용 효율적인 고성능 IOPS를 제공하며, 원클릭 용량 증설을 지원합니다.',
    features: [
      '초고속 플래시 어레이(All-Flash) 및 하이브리드 디스크 구성',
      '무제한에 가까운 스케일아웃(Scale-out) 노드 확장성',
      '스냅샷 및 원격 복제를 통한 실시간 백업 지원',
      '중복제거(Deduplication) 및 데이터 압축률 최대 5:1 제공'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'p-4',
    category: 'server',
    name: 'ITCON CoreServer',
    title: '강력한 신뢰성의 가상화 통합 서버 인프라',
    summary: '안정적인 엔터프라이즈 비즈니스 운영을 지원하는 하드웨어 및 하이퍼바이저 패키지입니다.',
    description: '안정적인 고성능 CPU와 고대역폭 메모리를 탑재한 미션 크리티컬 서버 솔루션입니다. 가상화 플랫폼(VMware/KVM)이 최적 설계되어 하드웨어 리소스 효율을 극대화합니다.',
    features: [
      '엔터프라이즈 고사양 멀티코어 프로세서 탑재',
      '이중화 전원 공급 장치(Redundant PSU) 기본 탑재',
      '통합 원격 하드웨어 관리 모듈(IPMI) 탑재',
      '업계 최장 5년 무상 밀착 유지보수 지원 및 모니터링'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1597852074816-d933c4d2b988?auto=format&fit=crop&w=800&q=80'
  }
];

export const defaultBoardPosts: BoardPost[] = [
  {
    id: 'b-1',
    boardType: 'notice',
    title: '[공지] ITCON 신규 홈페이지 리뉴얼 안내',
    content: '안녕하세요. ITCON 고객 여러분.\n\n고객님들께 더 나은 품질의 솔루션 정보와 최적화된 웹서비스 경험을 제공하고자 공식 웹사이트를 전면 리뉴얼 오픈하였습니다.\n\n이번 개편을 통해 ITCON의 주력 제품인 "이중화 솔루션 (ITCON HA)"과 "문서중앙화 (CloudDocs)"에 대한 상세 정보를 직관적으로 파악하실 수 있으며, 온라인 견적 및 기술 문의가 더욱 수월하도록 통합 Q&A 및 문의사항 게시판을 강화하였습니다.\n\n앞으로도 안전하고 신뢰할 수 있는 IT 인프라 솔루션 공급을 위해 최선을 다하겠습니다.\n\n감사합니다.\n\n- ITCON 임직원 일동',
    author: '관리자',
    createdAt: '2026-07-01'
  },
  {
    id: 'b-2',
    boardType: 'notice',
    title: '[안내] 하반기 정기 유지보수 및 기술 지원 서비스 스케줄 안내',
    content: '안녕하십니까, ITCON 기술지원센터입니다.\n\n고객사 시스템의 가용성 극대화 및 장애 예방을 위한 2026년도 하반기 정기 예방 점검 일정을 안내해 드립니다.\n\n1. 대상 고객: ITCON 유지보수 계약 체결 고객사\n2. 기간: 2026년 8월 1일 ~ 8월 31일\n3. 점검 항목:\n  - 이중화(HA) 실시간 복제 로그 및 하트비트 세션 정상 여부\n  - 스토리지 성능 리포트 및 디스크 건전성 분석\n  - 문서중앙화 에이전트 업데이트 및 백업 정상 작동 상태 확인\n\n점검 요청은 담당 영업대표 및 Q&A 문의사항 게시판을 이용해 주시기 바랍니다.',
    author: '관리자',
    createdAt: '2026-07-05'
  },
  {
    id: 'b-3',
    boardType: 'customer',
    title: 'ITCON HA 솔루션 도입 후 안정성이 극대화되었습니다.',
    content: '제조업 기업의 IT 인프라 관리자입니다.\n\n작년에 상시 장애가 발생하던 DB 서버에 ITCON HA 이중화 솔루션을 도입하였습니다. 도입 후 지난달 한 차례 전원 모듈 장애가 있었는데, 단 4초 만에 세컨더리 서버로 완벽히 백업 전환되어 공장 생산 라인이 중단 없이 흘러갈 수 있었습니다.\n\n친절한 컨설팅과 정밀한 기술지원에 감사드립니다.',
    author: '김*현 (제조기업 IT팀)',
    createdAt: '2026-06-25'
  },
  {
    id: 'b-4',
    boardType: 'inquiry',
    title: '이중화 솔루션 도입 단가 및 구축 소요기간 문의',
    content: '안녕하세요. 현재 웹서버 2대 및 공유 스토리지 이중화 구성을 검토하고 있는 중소기업입니다.\n혹시 ITCON HA 제품 도입 시 대략적인 견적 단가와, 설치부터 안정화 테스트까지 완료되는 데 걸리는 전체 소요 기간이 어느 정도 되는지 이메일(sales_test@test.com)로 송부 부탁드립니다.',
    author: '박정우 과장',
    createdAt: '2026-07-07',
    status: 'answered',
    answer: '안녕하세요, 박정우 과장님. ITCON 영업팀입니다.\n\n웹서버 2대 및 공유 스토리지 구성 환경에 당사 ITCON HA 라이선스는 매우 효율적으로 적용 가능합니다. 대략적인 소요 기간은 설치 및 설정 1일, 가용성 보장 시나리오(페일오버) 정밀 테스트 1~2일로 총 3영업일 내외에 안정적인 인프라 구축이 완료됩니다.\n\n문의하신 사양을 토대로 대략적인 기본 견적서를 기재해주신 이메일로 발송해 드렸습니다. 상세 엔지니어 컨설팅이 추가로 필요하시면 언제든 02-2070-3200으로 유선 연락 주시기 바랍니다.\n\n감사합니다.',
    isPrivate: false
  },
  {
    id: 'b-5',
    boardType: 'inquiry',
    title: '사내 보안 강화를 위한 문서중앙화 솔루션 시연 요청',
    content: '임직원 120명 규모의 금융 핀테크 스타트업입니다. 중요 소스코드 및 개인정보 파일의 외부 유출을 전면 방지하기 위해 ITCON CloudDocs 문서중앙화 도입을 고민하고 있습니다.\n도입 전에 혹시 사내로 방문해주셔서 실제 가상 드라이브 기술과 반출 승인 프로세스에 대한 실물 시연(Demo)이 가능한지 여쭙고 싶습니다.',
    author: '이지은 이사',
    createdAt: '2026-07-08',
    status: 'pending',
    isPrivate: true
  }
];

export const defaultSiteConfig: SiteConfig = {
  logoText: 'IT CON',
  primaryColor: '#2F3D8F', // Beautiful brand deep blue matching the uploaded logo
  pointColor: '#17A2B8', // Cyan / Light Blue
  fontFamily: 'sans',
  
  heroTitle: '가장 안전하고 신뢰할 수 있는 IT 인프라 솔루션',
  heroSub: 'ITCON은 완벽한 무중단 이중화 솔루션과 혁신적인 보안 문서중앙화 플랫폼을 통해 기업의 소중한 비즈니스 자산과 서비스 연속성을 보장합니다.',
  heroBadge: 'Enterprise Servers & Storage Software Expert',
  
  aboutTitle: '끊임없는 기술 혁신으로 내일의 안전을 설계합니다',
  aboutSub: 'ITCON은 고객의 성공을 최우선으로 생각하는 최고 사양의 솔루션 파트너입니다.',
  aboutContent: '우리는 다년간 축적된 인프라 가상화, 무중단 이중화(High Availability), 지능형 분산 스토리지 설계 경험을 바탕으로 공공, 금융, 의료, 제조 등 다양한 부문의 비즈니스 안정을 선도하고 있습니다. ITCON과 함께 기업 내 디지털 지적 자산을 완벽히 보호하고 예측 불가능한 하드웨어 장애 상황에서도 비즈니스의 무한한 흐름을 이어가십시오.',
  ceoGreeting: 'ITCON은 단순히 소프트웨어를 납품하는 것을 넘어, 고객사 비즈니스의 심장과도 같은 전산 인프라가 단 1초도 멈추지 않고 고유의 속도를 유지할 수 있도록 안전하고 고도로 정밀화된 기술 지원 파트너십을 약속드립니다.\n\n- 대표이사 이준형 -',
  
  seoTitle: 'ITCON | 서버 스토리지 이중화 및 문서중앙화 소프트웨어 솔루션',
  seoDescription: 'IT 인프라 소프트웨어 전문 기업 ITCON. 무중단 서비스 구축을 위한 이중화(HA) 솔루션, 지식 자산 유출 방지를 위한 문서중앙화(CloudDocs)를 소개합니다.',
  seoKeywords: 'ITCON, 이중화솔루션, 문서중앙화, 서버 스토리지, 고가용성, HA, 이준형, IT솔루션, 보안파일서버',
  ogImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&h=630&q=80'
};
