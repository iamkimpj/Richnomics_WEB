/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_APP_TITLE: string;
  readonly VITE_APP_VERSION: string;
  readonly VITE_ENV: string;
  // 추가 환경 변수가 있으면 여기에 타입을 정의하세요
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

