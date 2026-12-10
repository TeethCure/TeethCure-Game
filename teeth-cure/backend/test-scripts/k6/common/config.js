// 공통 변수 및 설정 관리
export const CONFIG = {
  BASE_URL: 'https://j14b208.p.ssafy.io',

  // Bearer 접두어를 제외한 토큰을 실행 환경에서 받습니다.
  BEARER_TOKEN: __ENV.BEARER_TOKEN || '',
};

export function getTestPassword() {
  const password = __ENV.TEST_PASSWORD;
  if (!password) {
    throw new Error('TEST_PASSWORD 환경변수를 설정해주세요.');
  }
  return password;
}
