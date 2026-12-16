import { pool } from "@/lib/db";
import { Post } from "@/lib/types";
import { connection } from "next/server";

// TODO: DB로 전환
// 샘플 데이터
// const posts: Post[] = [
//   {
//     id: 1,
//     title: "React 기초 강의 - 10강",
//     contents: "React TypeScript로 학습 시작",
//   },
//   {
//     id: 2,
//     title: "Next.js 초보 강의",
//     contents: "Next.js 학습 시작",
//   },
//   {
//     id: 3,
//     title: "JavaScript 초보 강의",
//     contents: "JavaScript 학습 시작",
//   },
// ];

// 전체 데이터 반환

export async function getPosts(): Promise<Post[]> {
  // 사전 렌더링에서 제외하고 요청 시점에 실행
  await connection();

  const result = await pool.query<Post>(
    "SELECT id, title, content FROM public.posts ORDER BY id DESC",
  );

  const posts = result.rows;
  return posts;
}

// 특정 id의 데이터 반환
export async function getPost(id: number): Promise<Post> {
  const result = await pool.query<Post>(
    "SELECT id, title, content FROM posts WHERE id = $1",
    [id],
  );

  return result.rows[0];
}
