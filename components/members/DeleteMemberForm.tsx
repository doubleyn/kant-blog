"use client";

import { deleteMember } from "@/app/members/actions";
import { useActionState } from "react";

export default function DeleteMemberForm({ id }: { id: number }) {
  const [state, formAction, isPending] = useActionState(deleteMember, "");
  return (
    <form action={formAction}>
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        disabled={isPending}
        className="text-red-600 hover:underline cursor-pointer"
      >
        {isPending ? "삭제 중..." : "삭제"}
      </button>

      <p>{state}</p>
    </form>
  );
}
