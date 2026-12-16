"use client";

import { createMember } from "@/app/members/actions";
import MemberForm from "@/components/members/MemberForm";

export default function NewMemberPage() {
  return (
    <>
      <h1>회원가입</h1>
      <MemberForm action={createMember} />
    </>
  );
}
