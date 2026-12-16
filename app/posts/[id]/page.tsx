/**
 * /posts/2 => params id = 2
 */

import DeletePostForm from "@/components/posts/DeletePostForm";
import LikeButton from "@/components/LikeButton";
import { getPost } from "@/lib/posts";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function PostPage({ params }: PageProps<"/posts/[id]">) {
  const { id } = await params; // URL의 id값

  // 임시로 오류 발생 id=500
  if (id === "500") throw new Error("오류 테스트");

  // DB에서 세부 데이터 Fetching 로직
  const post = await getPost(Number(id));

  if (!post) notFound();

  return (
    <div>
      <h1>게시글 번호 {id}</h1>
      <p>제목: {post.title}</p>
      <p>{post.content}</p>

      <div className="flex gap-3">
        <LikeButton />
        <Link
          href={`/posts/${id}/edit`}
          className="text-blue-600 hover:underline"
        >
          수정
        </Link>
        <DeletePostForm id={post.id} />
      </div>
    </div>
  );
}
