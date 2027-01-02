# 타이포그래피

한국어와 영문 UI·본문은 Pretendard Variable을 사용합니다. 코드에는 Fira Code와 시스템 고정폭 글꼴을 사용합니다.
글꼴 파일은 앱에서 로드하고, 공통 크기·굵기·행간·자간은 UI 패키지에서 관리합니다.

## 크기와 행간

기본 글자 크기 16px에서의 값입니다. 제목과 본문은 화면 너비 375–992px 사이에서
`clamp()`로 연속적으로 커지며, rem 단위를 사용해 사용자 글자 크기 설정을 반영합니다.

| 용도    | 크기 (모바일 → 데스크톱) | 행간 | 권장 굵기 |
| ------- | ------------------------ | ---- | --------- |
| h1      | 36 → 40px                | 1.25 | 700       |
| h2      | 32 → 36px                | 1.3  | 700       |
| h3      | 28 → 32px                | 1.35 | 700       |
| h4      | 24 → 28px                | 1.4  | 700       |
| h5      | 20 → 24px                | 1.45 | 700       |
| h6      | 18 → 20px                | 1.5  | 700       |
| body-lg | 18 → 20px                | 1.75 | 400       |
| body    | 16 → 18px                | 1.75 | 400       |
| body-sm | 14 → 16px                | 1.65 | 400       |
| caption | 12px                     | 1.5  | 400       |
| label   | 14px                     | 1.5  | 500       |
| code    | 부모 크기의 0.875배      | 1.6  | 400       |

본문은 자간을 기본값으로 두고, 제목에만 `-0.025em`을 적용합니다.
글 목록 제목에는 본문보다 짧은 `--line-height-title: 1.4`를 사용합니다.
한국어 본문은 어절 단위로 줄바꿈하고, 긴 URL은 줄을 넘겨 화면 밖으로 나가지 않게 합니다.
코드의 줄바꿈 방식은 코드 블록 컴포넌트에서 정합니다.

## 앱에서 가져오기

```tsx
import "@kyoungah/ui/build/styles/global.css";
import "@kyoungah/ui/build/styles/typography.css";
```

개발 블로그는 기존 로컬 폰트를 `next/font/local`로 로드하고 `html`에
`--font-pretendard` 변수를 연결합니다. `font-display: swap`을 사용하며,
Pretendard를 불러오기 전에는 시스템 글꼴로 표시합니다.

다른 앱에서는 Pretendard Variable 웹폰트를 직접 로드해도 됩니다.
`typography.css`는 외부 CDN 요청이나 글꼴 다운로드를 추가하지 않습니다.

## 컴포넌트에서 사용하기

```css
.title {
  font-size: var(--font-size-h2);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-h2);
  letter-spacing: var(--letter-spacing-heading);
}

.caption {
  font-size: var(--font-size-caption);
  line-height: var(--line-height-caption);
}

.code {
  font-family: var(--font-family-mono);
  font-size: var(--font-size-code);
  line-height: var(--line-height-code);
}
```

크기 토큰만으로 제목 요소가 만들어지지는 않습니다. 문서 구조에 맞는 `h1`–`h6` 요소를 사용합니다.
`--default-font-family`, `--font-size-small`, `--line-height-small`은 기존 코드와의 호환을 위해 유지합니다.

글꼴 참고: [Pretendard 공식 안내](https://github.com/orioncactus/pretendard).
