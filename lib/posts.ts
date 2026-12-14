// 게시글 형태로 객체 타입 선언
export type Post = {
  id: number;
  title: string;
  contents: string;
};

// TODO: DB로 전환
// 샘플 데이터
const posts: Post[] = [
  {
    id: 1,
    title: "React 초보 강의",
    contents: "React TypeScript로 학습 시작",
  },
  {
    id: 2,
    title: "Next.js 초보 강의",
    contents: "Next.js 학습 시작",
  },
];

export async function getPosts() {
  return posts;
}
