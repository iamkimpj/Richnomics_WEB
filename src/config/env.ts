// 환경 변수를 안전하게 사용하기 위한 설정 파일

export const env = {
  apiUrl: import.meta.env.VITE_API_URL,
  appTitle: import.meta.env.VITE_APP_TITLE,
  appVersion: import.meta.env.VITE_APP_VERSION,
  env: import.meta.env.VITE_ENV,
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
} as const;

// 필수 환경 변수 검증
const requiredEnvVars = ['VITE_API_URL', 'VITE_APP_TITLE'] as const;

requiredEnvVars.forEach((varName) => {
  if (!import.meta.env[varName]) {
    throw new Error(`Missing required environment variable: ${varName}`);
  }
});

export default env;

