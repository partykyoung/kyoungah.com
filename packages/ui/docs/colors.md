# 컬러 팔레트

## 다섯 색상 계열

| 계열 | 기준색 | 토큰 |
| --- | --- | --- |
| 노랑 | `#EAB308` | `--color-yellow-500` |
| 초록 | `#22C55E` | `--color-green-500` |
| 빨강 | `#EF4444` | `--color-red-500` |
| 파랑 · 대표색 | `#2EB2FF` | `--color-primary` |
| 검정 · 회색 | `#000000` | `--color-black`, `--color-neutral-*` |

각 계열은 50–950 단계로 구성합니다. 회색은 RGB 채널 값이 같은 무채색으로 정의하며,
흰색 `--color-white`도 기본 배경색으로 제공합니다.

파랑은 대표색과 정보, 초록은 성공, 노랑은 주의, 빨강은 오류에 사용합니다.
본문과 배경, 구분선은 검정·회색·흰색을 중심으로 구성합니다.

## 사용법

기존 `color-palette.css`를 가져오면 팔레트와 용도별 토큰을 함께 사용할 수 있습니다.
컴포넌트에는 역할이 정해진 토큰을 우선 사용합니다.

```css
.surface {
  background: var(--color-bg-surface);
  color: var(--color-text-primary);
  border-color: var(--color-border-default);
}

.brand-button {
  background: var(--color-action-primary-bg);
  color: var(--color-action-primary-text);
}

.brand-button:hover {
  background: var(--color-action-primary-hover);
}

.brand-button:active {
  background: var(--color-action-primary-active);
}

.link {
  color: var(--color-text-link);
}
```

대표색 배경 위의 글자는 검정으로 사용합니다.
흰 배경의 작은 링크에는 진한 파랑인 `--color-text-link`를 사용합니다.
기본 테마는 라이트이며, `html`에 `data-theme="dark"`를 지정하면 용도별 토큰이 전환됩니다.

## 기존 코드 호환

`--blue500-rgb`, `--grey900-rgb`, `--yellow500-rgb`, `--primary-rgb` 등 기존 RGB 변수 이름은 유지합니다.
새 대표색은 `--blue500-rgb`와 `--primary-rgb`에도 동일하게 연결됩니다.
