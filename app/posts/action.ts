"use server";

/**
 * useActionState에 연결하는 서버 전용 함수
 *
 * - _prev: 이전 결과 메시지, _: 데이터가 없음을 표시하는 관례
 * - formData: 넘어온 폼 데이터
 */
export async function createPost(
  _prev: String,
  formData: FormData,
): Promise<string> {
  // 클라이언트로부터 전송받은 데이터
  const title = String(formData.get("title")).trim();
  const content = String(formData.get("content") || "").trim();

  if (!title || !content) {
    return "제목과 내용을 입력하세요";
  }

  // 테스트용
  await new Promise<void>((res) => setTimeout(res, 1000));

  return "서버 전송 완료";
}
