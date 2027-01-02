# 저장소 작업 안내

이 저장소는 React 앱과 공통 패키지를 관리하는 pnpm 모노레포입니다.

`packages/ui`를 변경하거나 앱에서 UI 패키지를 사용하는 방식을 바꿀 때는 먼저 아래 문서를 읽습니다.

- [UI 패키지 설계와 사용법](packages/ui/README.md)
- [UI 패키지 작업 규칙](packages/ui/AGENTS.md)

UI 패키지는 다양한 CSS 도구와 React 프레임워크에서 함께 쓰는 것이 목표입니다.
특정 앱의 Next.js·Astro 설정이나 CSS 도구를 공통 패키지의 필수 조건으로 만들지 않습니다.
