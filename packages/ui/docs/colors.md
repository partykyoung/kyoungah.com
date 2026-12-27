# 컬러 팔레트

![컬러 팔레트](./palette.svg)

## 기본 조합

| 역할 | 색상 | 토큰 |
| --- | --- | --- |
| 대표색 | `#2EB2FF` | `--color-primary` |
| 검정 | `#000000` | `--color-black` |
| 흰색 | `#FFFFFF` | `--color-white` |
| 따뜻한 배경 | `#FFFCF5` | `--color-bg-warm` |
| 차분한 보조색 | 바이올렛 `#8B5CF6` | `--color-violet-500` |
| 따뜻한 보조색 | 코랄 `#FF8A70` | `--color-coral-500` |

블루와 블랙을 기본으로 사용하고, 바이올렛과 코랄은 그림·사진·분류 등의 보조 포인트에 사용합니다.
그린·앰버·레드는 각각 성공·주의·오류 상태를 표시합니다.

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
흰 배경의 작은 링크에는 진한 블루인 `--color-text-link`를 사용합니다.
기본 테마는 라이트이며, `html`에 `data-theme="dark"`를 지정하면 용도별 토큰이 전환됩니다.

## 기존 코드 호환

`--blue500-rgb`, `--grey900-rgb`, `--primary-rgb` 등 기존 RGB 변수 이름은 유지합니다.
새 대표색은 `--blue500-rgb`와 `--primary-rgb`에도 동일하게 연결됩니다.
