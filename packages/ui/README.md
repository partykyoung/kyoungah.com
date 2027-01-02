# @kyoungah/ui

다양한 React 앱에서 함께 사용하는 UI 패키지입니다.
Tailwind CSS, SCSS, vanilla-extract, CSS Modules, 일반 CSS 등 소비 앱의 스타일링 방식을 자유롭게 선택할 수 있도록 설계합니다.
Next.js, Astro의 React 컴포넌트, Vite 기반 React 앱 등에서도 같은 컴포넌트와 디자인 토큰을 사용하는 것이 목표입니다.

## 설계 원칙

- **React 기반:** 공통 컴포넌트는 React와 표준 DOM을 기준으로 만듭니다.
- **CSS 도구 독립:** 소비 앱에 UI 패키지 전용 Tailwind 플러그인, SCSS 컴파일러, vanilla-extract 설정을 요구하지 않습니다.
- **프레임워크 독립:** 라우터, 이미지 최적화, 폰트 로더, 페이지 메타데이터 등 프레임워크 기능은 소비 앱에서 연결합니다.
- **기본 스타일과 확장:** 기본 디자인을 제공하고, CSS 변수와 `className`·`style`을 통해 앱에서 조정할 수 있게 만듭니다.
- **명시적 전역 스타일:** reset, 타이포그래피와 색상 토큰은 앱 진입점에서 선택해 가져옵니다.

패키지 내부에서는 현재 CSS Modules와 PostCSS를 사용합니다. 이는 패키지의 빌드 도구이며,
소비 앱이 같은 CSS 도구를 써야 한다는 의미는 아닙니다.

## 현재 사용법

현재는 모노레포 내부의 `workspace:*` 의존성으로 사용하며, 아래 경로는 현재 빌드 구조 기준입니다.

저장소 루트에서 빌드합니다.

```sh
pnpm --filter @kyoungah/ui build
```

앱의 전역 CSS 진입점에서 필요한 스타일을 가져옵니다.

```tsx
import "@kyoungah/ui/build/styles/global.css"; // 선택: reset
import "@kyoungah/ui/build/styles/color-palette.css";
import "@kyoungah/ui/build/styles/typography.css";
```

앱에 이미 reset이나 Tailwind Preflight가 있다면 `global.css`를 생략할 수 있습니다.
컴포넌트에서 사용하는 색상·타이포그래피 변수는 로드하거나 앱에서 직접 정의해야 합니다.

```tsx
import { Button } from "@kyoungah/ui/build/components/button";

export function SaveButton() {
  return (
    <Button className="save-button" type="submit">
      저장
    </Button>
  );
}
```

`className`에는 일반 CSS·SCSS·CSS Modules·vanilla-extract로 만든 클래스나 Tailwind 유틸리티를 전달합니다.
클래스 문자열의 순서만으로 덮어쓰기 우선순위가 결정되지는 않습니다.
앱의 CSS 레이어, 선택자 우선순위와 스타일 로드 순서를 고려하고, 디자인 값은 공개 CSS 변수를 우선 활용합니다.

```css
.save-button {
  color: var(--color-action-primary-text);
  background-color: var(--color-action-primary-bg);
}
```

## 컴포넌트 확장 규칙

컴포넌트는 기본 클래스와 `className`을 함께 적용하고 `style`, `id`, `aria-*`, `data-*`,
DOM 이벤트와 해당 요소의 기본 속성을 전달합니다. `AspectRatio`와 `CircularLoader`는
내부 기본 인라인 스타일에 사용자 `style`을 마지막으로 병합하므로 같은 속성은 사용자 값이 우선합니다.

`asChild`를 지원하는 컴포넌트는 추가 요소 없이 하나의 자식에 속성을 합칩니다.
이때 클래스는 합쳐지고, 동일한 인라인 스타일은 자식 값이 우선합니다.

썸네일은 이미지와 이를 감싸는 영역을 각각 조정할 수 있습니다.
일반 이미지 props는 `img`에, `wrapperProps`는 `AspectRatio` 영역에 적용합니다.
기존 `ratio` API는 높이/너비의 백분율이며, `56.25`는 16:9 영역을 뜻합니다.

```tsx
import { PostPreviewThumbnail } from "@kyoungah/ui/build/components/post-preview";

<PostPreviewThumbnail
  src="/thumbnail.png"
  alt="글 썸네일"
  className="thumbnail-image"
  style={{ objectFit: "cover" }}
  wrapperProps={{
    ratio: 56.25,
    className: "thumbnail-frame",
    style: { borderRadius: 8, overflow: "hidden" },
  }}
/>;
```

DOM 속성 전달, 클래스·스타일 병합과 `asChild` 조합은 아래 회귀 테스트로 확인합니다.

```sh
pnpm --filter @kyoungah/ui test
```

## 앱과 패키지의 역할

| UI 패키지                                | 소비 앱                                         |
| ---------------------------------------- | ----------------------------------------------- |
| React 컴포넌트와 기본 스타일             | 라우팅과 프레임워크별 링크·이미지 연결          |
| 색상·타이포그래피 CSS 변수               | 폰트 파일 로딩, 테마 선택과 유지                |
| 접근성, DOM 속성과 이벤트 전달           | 데이터 조회, 페이지 구성과 콘텐츠               |
| 소비 앱의 도구에 의존하지 않는 빌드 결과 | Tailwind·SCSS·vanilla-extract 등 앱 스타일 설정 |

Pretendard는 기본 권장 글꼴입니다. `next/font`나 특정 CDN을 UI 패키지에서 직접 사용하지 않습니다.
개발 블로그의 `next/font/local` 연결은 앱 쪽 구현 예시이며, 다른 앱은 자체 폰트 로딩 방식을 사용합니다.

## 현재 구현과 확인할 부분

위 원칙은 앞으로의 변경 기준입니다. 모든 조합에서의 호환성을 검증했다는 뜻은 아닙니다.

- 현재 컴포넌트 CSS는 Rollup 빌드에서 JavaScript에 포함되어 런타임에 삽입됩니다. SSR·SSG의 초기 스타일 표시와 CSS 우선순위는 프레임워크별로 확인해야 합니다.
- Next.js의 Server/Client Component 경계와 Astro의 React hydration 방식은 실제 통합 시 확인합니다. 모든 컴포넌트를 일괄적으로 Client Component로 만들지 않습니다.

## 관련 문서

- [에이전트 작업 규칙](AGENTS.md)
- [색상 체계](docs/colors.md)
- [타이포그래피](docs/typography.md)
