import { createPost } from "@/app/posts/action";
import PostForm from "@/components/posts/PostForm";

export default function NewPostPage() {
  return (
    <>
      <h1>글 작성</h1>
      <PostForm action={createPost} />
    </>
  );
}
