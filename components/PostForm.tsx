"use client";

import { useActionState } from "react";

type PostFormProps = {
  action: (prev: string, formData: FormData) => Promise<string>;
};

export default function PostForm({ action }: PostFormProps) {
  // state: 서버 응답 메시지, formAction: 폼 제출 함수
  const [state, formAction, isPending] = useActionState(action, "");

  return (
    <form action={formAction} className="post-form">
      <label>
        제목
        <input name="title" required />
      </label>

      <label>
        내용
        <textarea name="content" required />
      </label>

      {/* 처리 중에 중복 제출을 방지하기 위해 버튼을 비활성화 */}
      <button type="submit" disabled={isPending}>
        {isPending ? "저장 중 ..." : "저장"}
      </button>

      {/* 서버가 반환한 메시지 출력 */}
      <p>{state}</p>
    </form>
  );
}
