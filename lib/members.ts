import { pool } from "@/lib/db";
import { Member } from "@/lib/types";
import { connection } from "next/server";

export async function getMembers(): Promise<Member[]> {
  await connection();

  const result = await pool.query<Member>(
    "SELECT id, email, name, created_at FROM members ORDER BY id DESC",
  );

  return result.rows;
}

export async function getMember(id: number): Promise<Member> {
  await connection();

  const result = await pool.query<Member>(
    "SELECT id, email, name, created_at FROM members WHERE id = $1",
    [id],
  );

  return result.rows[0];
}

export async function isValidMemberId(id: number): Promise<boolean> {
  await connection();

  // TODO
  return true;
}
