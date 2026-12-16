// 클라이언트 컴포넌트
"use client";

import { deletePost } from "@/app/posts/action";
import { useActionState } from "react";

// 상세 페이지에서 삭제할 게시글 id를 props로 전달
export default function DeletePostForm({ id }: { id: number }) {
  const [state, formAction, isPending] = useActionState(deletePost, "");

  return (
    <form action={formAction} className="inline-block">
      {/* 삭제 대상 글번호 서버로 전달 */}
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        disabled={isPending}
        className="text-red-600 hover:underline cursor-pointer"
      >
        {isPending ? "삭제 중 ..." : "삭제"}
      </button>

      <p>{state}</p>
    </form>
  );
}
