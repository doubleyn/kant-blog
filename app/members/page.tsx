import DeleteMemberForm from "@/components/members/DeleteMemberForm";
import { getMembers } from "@/lib/members";
import Link from "next/link";

export default async function MembersPage() {
  const members = await getMembers();
  return (
    <>
      <h1>회원 목록</h1>

      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-gray-300 text-left">
            <th className="px-4 py-2 font-semibold">ID</th>
            <th className="px-4 py-2 font-semibold">이름</th>
            <th className="px-4 py-2 font-semibold">이메일</th>
            <th className="px-4 py-2 font-semibold">가입일</th>
            <th className="px-4 py-2 font-semibold">관리</th>
          </tr>
        </thead>

        <tbody>
          {/* 결과가 없을 때 안내 문구 표시 */}
          {members.length === 0 && (
            <tr>
              <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                가입한 회원이 없습니다.
              </td>
            </tr>
          )}

          {members.map((member) => (
            <tr
              key={member.id}
              className="border-b border-gray-200 hover:bg-gray-50"
            >
              <td className="px-4 py-2">{member.id}</td>
              <td className="px-4 py-2">{member.name}</td>
              <td className="px-4 py-2">{member.email}</td>
              <td className="px-4 py-2">
                {member.created_at.toLocaleDateString("ko-KR")}
              </td>
              <td className="px-4 py-2">
                <div className="flex gap-2">
                  <Link
                    href={`/members/${member.id}/edit`}
                    className="text-blue-600 hover:underline"
                  >
                    수정
                  </Link>
                  <DeleteMemberForm id={member.id} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
