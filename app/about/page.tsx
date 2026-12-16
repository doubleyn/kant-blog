import Image from "next/image";

export default function About() {
  return (
    <>
      <h1>블로그 소개</h1>

      {/* 
      - eager: 바로 로딩
      - lazy: 스크롤 다운했을 때 이미지 근처를 렌더링할 때
      */}

      <Image
        src="/images/typingcat.gif"
        alt="타자치는 고양이"
        width="100"
        height="100"
        loading="eager"
        className="rounded-full"
      />
    </>
  );
}
