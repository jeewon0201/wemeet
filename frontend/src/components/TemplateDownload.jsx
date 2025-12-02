import React from "react";

// title: 템플릿 이름
// description: 설명 (옵션)
// fileName: 다운로드할 파일명 (예: resume_a.docx)
export default function TemplateCard({ title, description, fileName }) {
  
  // public/templates 폴더 안에 있는 파일 경로 설정
  const filePath = `/templates/${fileName}`;

  return (
    <div className="bg-[#EBE9FB] rounded-xl shadow-inner p-6 flex flex-col gap-4 w-full max-w-sm transition hover:shadow-md">
      {/* 1. 카드 제목 */}
      <h3
        className="text-[18px] font-bold font-[Pretendard] text-gray-900"
        style={{ lineHeight: "140%", letterSpacing: "-0.025em" }}
      >
        {title}
      </h3>

      {/* 2. 설명 (있으면 표시) */}
      <p
        className="text-[14px] text-gray-600 font-[Pretendard] flex-grow"
        style={{ lineHeight: "150%", letterSpacing: "-0.025em" }}
      >
        {description || "깔끔하고 세련된 스타일의 이력서 양식입니다."}
      </p>

      {/* 3. 다운로드 버튼 영역 */}
      <div className="mt-2">
        <a
          href={filePath}
          download // 클릭 시 파일 다운로드 강제
          className="block w-full"
        >
          <button 
            className="w-full py-3 rounded-lg text-white text-[15px] font-[Pretendard] font-medium transition hover:brightness-110"
            style={{ backgroundColor: "#5F43FF" }} // 기존 ON 상태 색상 활용
          >
            양식 다운로드
          </button>
        </a>
      </div>
    </div>
  );
}