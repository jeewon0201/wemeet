// src/components/Header.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { CircleIcon } from "../components/IconSet";
import logo from "../assets/icons/logo.svg";

export default function Header({ isLoggedIn, currentUser, onLogout }) {
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 left-0 w-full h-[60px] bg-white/90 backdrop-blur-md shadow-sm z-50">
      
      {/* [1] relative 추가: 내부의 nav가 이 박스를 기준으로 중앙을 잡도록 설정
         [2] justify-between: 로고(왼쪽)와 유저버튼(오른쪽)을 양 끝으로 배치
      */}
      <div className="w-full h-full max-w-screen-2xl mx-auto flex items-center justify-between px-12 relative">

        {/* 1. 왼쪽: 로고 (단독 배치) */}
        <div
          className="cursor-pointer"
          onClick={() => navigate("/main")}
        >
          <img 
            src={logo} 
            alt="FITURE Logo" 
            className="h-6 w-auto" 
          />
        </div>

        {/* 2. 중앙: 네비게이션 (Absolute로 강제 중앙 정렬) */}
        <nav className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 flex gap-8 text-sm">
          <span
            onClick={() => navigate("/upload")}
            className="text-gray-600 hover:text-gray-900 cursor-pointer font-medium"
          >
            upload
          </span>
          <span
            onClick={() => navigate("/dashboard1")}
            className="text-gray-600 hover:text-gray-900 cursor-pointer font-medium"
          >
            dashboard
          </span>
          <span
            onClick={() => navigate("/resume")}
            className="text-gray-600 hover:text-gray-900 cursor-pointer font-medium"
          >
            resume templates
          </span>
        </nav>

        {/* 3. 오른쪽: 유저 정보 및 버튼 */}
        <div className="flex items-center gap-2">
          {isLoggedIn ? (
            <>
              <CircleIcon />
              <span className="text-gray-700 font-medium">{currentUser?.username}</span>
              <button
                onClick={onLogout}
                className="px-5 py-2 bg-transparent border-2 border-[#1AC0A4] text-[#1AC0A4] font-medium rounded-md hover:bg-[#1AC0A4] hover:text-white transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => navigate("/register")}
              className="px-5 py-2 bg-transparent border-2 border-[#1AC0A4] text-[#1AC0A4] font-medium rounded-md hover:bg-[#1AC0A4] hover:text-white transition-colors"
            >
              Sign Up
            </button>
          )}
        </div>
        
      </div>
    </header>
  );
}