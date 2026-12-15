"use client";

import Link from "next/link";

export default function ErrorPage() {
  return (
    <>
      <h1>오류가 발생했습니다.</h1>
      <Link href="/">홈으로 돌아가기</Link>
    </>
  );
}
