# k6 테스트 인증값 설정

고정 JWT와 로그인 비밀번호는 저장소에 보관하지 않습니다.

- `TEST_PASSWORD`: 회원가입·로그인 테스트에 사용할 비밀번호입니다. 반드시 실행 환경에 설정하세요. 누락되면 HTTP 요청 전에 오류를 발생시킵니다.
- `BEARER_TOKEN`: 필요한 경우에만 실행 환경에 설정하세요. `Bearer ` 접두어는 제외합니다.
- 테스트 계정이 이미 존재하면 해당 계정의 비밀번호와 `TEST_PASSWORD`가 일치해야 합니다.

비밀번호를 명령 기록에 남기지 않는 실행 예시(Bash/Zsh):

```sh
cd teeth-cure/backend/test-scripts/k6
read -s TEST_PASSWORD
export TEST_PASSWORD
k6 run api/create-users.js
# 필요한 테스트 스크립트를 같은 환경에서 실행합니다.
unset TEST_PASSWORD
```

회원가입 테스트는 데이터를 생성합니다. 허가된 테스트 환경에서만 실행하세요.
기존 커밋에 기록된 인증값은 이 변경으로 삭제되지 않습니다. 실제 사용 중인 값과 같다면 별도로 교체하세요.
