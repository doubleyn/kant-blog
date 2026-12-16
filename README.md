# Kant Blog

## Supabase 회원 관리 과제

> https://fullstack-lectures.vercel.app/#/%EB%AF%B8%EB%8B%88%EA%B3%BC%EC%A0%9C/kant-nextjs-day3

### 기능 요구사항 - 필수

- [x] F1. 회원 목록 `/members`
  - Server Component에서 회원 목록을 SELECT로 조회
  - 최신 가입 순(id 내림차순)으로 번호 · 이메일 · 이름 · 가입일 표시
  - 회원이 없으면 「가입한 회원이 없습니다.」 표시
  - password는 SELECT하지 않고 화면에도 표시하지 않음
  - 상단에 회원가입 링크, 각 행에 수정 링크(`/members/번호/edit`)

- [x] F2. 회원가입 `/members/new`
  - Server Action으로 입력값을 검증하고 INSERT
  - 입력: 이메일, 이름, 비밀번호, 비밀번호 확인
  - 빈 값과 비밀번호 확인 불일치를 서버에서 검사하고 메시지 표시
  - 이미 가입된 이메일이면 중복 메시지 표시
  - 성공하면 revalidatePath 후 `/members`로 이동

- [x] F3. 회원 수정 `/members/[id]/edit`
  - 기존 값을 채운 폼으로 이메일과 이름을 UPDATE
  - 기존 이메일 · 이름이 입력된 상태로 표시 (비밀번호 입력란 없음)
  - 없는 번호나 잘못된 번호(`/members/abc/edit`)는 not-found 화면
  - 다른 회원이 쓰는 이메일로 바꾸면 중복 메시지 표시
  - 성공하면 `/members`로 이동해 변경 내용 확인

- [x] F4. 회원 삭제
  - 수정 화면의 삭제 버튼으로 회원을 DELETE
  - 삭제 폼은 별도 Client Component로 분리 (11장 DeletePostForm 참고)
  - 처리 중에는 버튼 비활성화 · 「삭제 중...」 표시
  - 성공하면 `/members`로 이동, 목록에서 사라짐
  - 삭제한 회원의 수정 주소를 다시 열면 not-found 화면

### 기능 요구사항 - 도전

- [ ] 비밀번호 변경
  - 현재 비밀번호를 확인한 뒤 새 비밀번호로 변경
  - 현재 비밀번호를 SELECT로 조회하고 입력값과 비교 (해시 검증)
  - 일치하면 새 비밀번호를 해싱하여 UPDATE
  - 수정 화면에 별도 폼으로 추가

- [ ] 회원 수 표시
  - 목록 상단에 「전체 회원 N명」 표시
  - `SELECT COUNT(*)::int AS count FROM public.members`
  - COUNT 결과는 bigint이며 pg에서 기본적으로 문자열로 반환하므로 `::int`로 변환

- [ ] 이름 · 이메일 검색
  - `/members?q=홍`처럼 검색어로 목록 필터링
  - 페이지 props의 `searchParams`를 await로 조회
  - `WHERE name ILIKE $1 OR email ILIKE $1`
  - 검색값은 `%${q}%` 형태로 만들어 파라미터 배열로 전달

- [ ] 삭제 전 확인
  - 실수로 삭제하지 않도록 확인 창 표시
  - form의 `onSubmit`에서 `confirm()` 호출
  - 취소하면 `event.preventDefault()`로 제출 중단

- [ ] 검증 실패 시 입력값 유지
  - 검증 실패 메시지와 함께 기존 입력값 유지
  - Server Action에서 메시지와 입력값을 객체로 반환
  - input의 `defaultValue`에 반환된 값 연결
  - 비밀번호 등 민감한 입력값은 반환하지 않음
