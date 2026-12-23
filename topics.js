export const categories = [
  {
    id: 'research', name: '사전 연구', summary: '탐구 주제와 선행 사례',
    topics: [
      { id: 'exploration', name: '사전 탐구', description: '프로젝트의 목표와 해결할 문제, 초기 아이디어를 기록합니다.' },
      { id: 'prior-research', name: '선행 연구', description: '참고한 논문과 프로젝트, 적용해 볼 방법을 정리합니다.' },
    ],
  },
  {
    id: 'software', name: '소프트웨어', summary: '시뮬레이션과 자율주행',
    topics: [
      { id: 'mujoco', name: 'MuJoCo 강화학습', description: '시뮬레이션 환경, 학습 설정과 실험 결과를 기록합니다.' },
      { id: 'turtlebot-navigation', name: 'TurtleBot 자율주행 공부', description: '지도 작성, 위치 추정, 경로 계획과 주행 실험을 기록합니다.' },
    ],
  },
  {
    id: 'hardware', name: '하드웨어', summary: '로봇팔과 차체 제작',
    topics: [
      { id: 'arm-build', name: '로봇팔 제작', description: 'SO-101의 조립과 물체 집기 실험, ROBOTIS OMX의 원격조종 과정을 기록합니다.' },
      { id: 'turtlebot-modification', name: 'TurtleBot 개조', description: '차체와 센서 배치, 배선 변경과 테스트 결과를 기록합니다.' },
    ],
  },
];

export const topics = new Map(categories.flatMap(category =>
  category.topics.map(topic => [topic.id, { ...topic, category }])
));

export const statuses = { planned: '계획', active: '진행 중', done: '완료' };
