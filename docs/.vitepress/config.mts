import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'ko-KR',
  title: 'AI로 서비스 만들기',
  description: '개발, 디자인, 기획 경험이 없어도 AI 코딩 도구로 직접 서비스를 만드는 입문 교재',
  base: '/ai-service-guide-DRA/',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css' }]
  ],
  themeConfig: {
    nav: [
      { text: '교재', link: '/01-service-structure' },
      { text: '용어 사전', link: '/appendix' }
    ],
    sidebar: [
      {
        text: '기초 개념',
        items: [
          { text: '1장. 서비스의 구조', link: '/01-service-structure' },
          { text: '2장. AI 모델 고르기', link: '/02-ai-models' },
          { text: '3장. Git 기본 개념', link: '/03-git-basics' }
        ]
      },
      {
        text: 'AI와 일하는 방식',
        items: [
          { text: '4장. 작업 기록 시스템', link: '/04-issue-and-pr' },
          { text: '5장. PR 확인하는 법', link: '/05-review-pr' }
        ]
      },
      {
        text: '무엇을 어떻게 만들까',
        items: [
          { text: '6장. 기획 기초', link: '/06-planning' },
          { text: '7장. UX·UI 핵심 원칙', link: '/07-ux-ui' },
          { text: '8장. AI로 디자인하기', link: '/08-ai-design' }
        ]
      },
      {
        text: '출시까지',
        items: [{ text: '9장. 전체 개발 흐름', link: '/09-full-flow' }]
      },
      {
        text: '길을 잃지 않으려면',
        items: [{ text: '10장. 지금 어디쯤인가', link: '/10-where-am-i' }]
      },
      {
        text: '부록',
        items: [{ text: '요약과 용어 사전', link: '/appendix' }]
      }
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/junghwaYang/ai-service-guide-DRA' }],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '검색', buttonAriaLabel: '검색' },
          modal: {
            noResultsText: '검색 결과가 없습니다',
            resetButtonTitle: '지우기',
            footer: { selectText: '선택', navigateText: '이동', closeText: '닫기' }
          }
        }
      }
    },
    outline: { level: [2, 3], label: '이 장의 목차' },
    docFooter: { prev: '이전 장', next: '다음 장' },
    lastUpdated: { text: '마지막 수정' },
    darkModeSwitchLabel: '다크 모드',
    sidebarMenuLabel: '목차',
    returnToTopLabel: '맨 위로',
    footer: { message: 'Devroder Studio', copyright: '© 2026 Devroder Studio' }
  }
})
