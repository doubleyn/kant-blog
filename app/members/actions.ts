"use server";
import { pool } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { DatabaseError } from "pg";

// UNIQUE 제약 조건 위반(같은 이메일이 이미 있음)인지 확인합니다.
export async function isDuplicateEmail(error: unknown): Promise<boolean> {
  return error instanceof DatabaseError && error.code === "23505";
}

export async function createMember(
  _prev: String,
  formData: FormData,
): Promise<string> {
  try {
    const email = String(formData.get("email")).trim();
    const name = String(formData.get("name")).trim();
    const password = String(formData.get("password")).trim();
    const passwordConfirm = String(formData.get("passwordConfirm")).trim();

    if (!email || !name) {
      return "이메일과 이름을 입력하세요";
    }

    if (!password || !passwordConfirm) {
      return "비밀번호를 입력하세요";
    }

    if (password !== passwordConfirm) {
      return "비밀번호를 다시 확인해주세요";
    }

    try {
      await pool.query(
        "INSERT INTO members (email, name, password) VALUES ($1, $2, $3)",
        [email, name, password],
      );
    } catch (e) {
      console.error("회원 등록 실패", e);
      return "회원 등록에 실패했습니다.";
    }
  } catch (error) {
    if (await isDuplicateEmail(error)) return "이미 가입된 이메일입니다.";

    console.error(error);
    return "회원가입에 실패했습니다.";
  }

  revalidatePath("/members");
  redirect("/members");
}

export async function updateMember(
  _prev: String,
  formData: FormData,
): Promise<string> {
  const id = Number(formData.get("id"));
  const email = String(formData.get("email")).trim();
  const name = String(formData.get("name")).trim();

  try {
    if (!email || !name) {
      return "이메일과 이름을 입력하세요";
    }

    const result = await pool.query(
      "UPDATE members SET email = $1, name = $2 WHERE id = $3",
      [email, name, id],
    );

    if (result.rowCount === 0) return "수정할 회원이 없습니다.";
  } catch (error) {
    if (await isDuplicateEmail(error)) return "이미 가입된 이메일입니다.";

    console.error(error);
    return `회원 수정에 실패했습니다.`;
  }

  revalidatePath("/members");
  redirect(`/members`);
}

export async function deleteMember(
  _prev: String,
  formData: FormData,
): Promise<string> {
  const id = Number(formData.get("id"));

  try {
    const result = await pool.query("DELETE FROM members WHERE id = $1", [id]);

    if (result.rowCount === 0) return "삭제할 회원이 없습니다.";
  } catch (e) {
    console.error(e);
    return "회원 삭제에 실패했습니다.";
  }

  revalidatePath("/members");
  redirect("/members");
}
