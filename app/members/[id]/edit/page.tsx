import { updateMember } from "@/app/members/actions";
import MemberForm from "@/components/members/MemberForm";
import { getMember } from "@/lib/members";
import { notFound } from "next/navigation";

export default async function EditMemberPage({
  params,
}: PageProps<"/members/[id]/edit">) {
  const { id } = await params;

  const memberId = Number(id);
  if (!Number.isInteger(memberId) || memberId <= 0) notFound();

  const member = await getMember(memberId);
  if (!member) notFound();

  return (
    <>
      <h1>회원 수정</h1>
      <MemberForm action={updateMember} member={member} />
    </>
  );
}
