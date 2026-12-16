import type { SkillGroup } from '../types/portfolio';

export const skillGroups: SkillGroup[] = [
  {
    title: 'Backend',
    items: ['Spring Boot'],
    description: 'Spring Boot를 활용한 백엔드 개발도 다룹니다.',
  },
  {
    title: 'Frontend',
    items: [
      'React',
      'TypeScript',
      'JavaScript',
      'HTML',
      'CSS',
      'Tailwind CSS',
      'Vite',
    ],
    description:
      'React와 TypeScript로 사용자 흐름을 구현합니다. 여기도에서 API 연동, 사진 업로드, 지도 시각화와 반응형 UI를 경험했습니다.',
  },
];
