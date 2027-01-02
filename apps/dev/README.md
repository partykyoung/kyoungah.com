# 개발 블로그

Markdown 글을 Next.js 정적 HTML로 빌드하고 Cloudflare Workers의 정적 자산으로 배포합니다.
DB나 Next.js 실행 서버는 사용하지 않습니다. `next/image`는 정적 배포를 위해 `unoptimized` 설정을 사용합니다.

## 개발

저장소 루트에서 실행합니다. 배포 도구인 Wrangler는 Node.js 22.19 이상을 요구합니다.

```sh
pnpm install
pnpm --filter @kyoungah/ui build
pnpm --filter @kyoungah/query build
pnpm --filter @kyoungah/script build
pnpm --filter kyoungah-dev-blog dev
```

## 글 목록과 태그

- 목록은 10개씩 표시하며, 다음 페이지 주소는 `/?page=2`입니다.
- 태그별 목록은 `/tags/react`, `/tags/후기` 같은 주소로 생성합니다.
- 목록과 태그 JSON은 `gen:build`로 갱신합니다.
- `publish: true`인 글만 정적 상세 페이지와 목록에 포함합니다.
- 태그 JSON을 다시 만들 때 더 이상 공개하지 않는 태그의 기존 JSON 파일도 제거합니다.

## Cloudflare 배포

`wrangler.jsonc`의 `assets.directory`가 Next.js 빌드 결과인 `out`을 가리킵니다.
컴포넌트나 UI 패키지에는 Cloudflare 전용 코드를 추가하지 않습니다.
정의되지 않은 주소는 빌드된 `404.html`을 사용합니다.

Cloudflare 계정으로 Wrangler 로그인 후 실행합니다.

```sh
pnpm --filter kyoungah-dev-blog gen:build
pnpm --filter kyoungah-dev-blog build
pnpm --filter kyoungah-dev-blog run deploy
```

같은 과정을 한 번에 실행하려면 다음 명령을 사용합니다.

```sh
pnpm --filter kyoungah-dev-blog release
```

빌드 결과만 먼저 확인하려면 `pnpm --filter kyoungah-dev-blog exec wrangler deploy --dry-run`을 사용합니다.
커스텀 도메인은 Cloudflare에서 별도로 연결하며, `public/CNAME`은 기존 GitHub Pages 설정입니다.

참고: [Cloudflare 정적 사이트 배포 안내](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/).
