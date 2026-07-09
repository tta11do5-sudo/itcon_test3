import React from 'react';
import { Phone, Mail, Printer, MapPin, Building2, User, FileText, Share2, Globe, Heart } from 'lucide-react';
import { SiteConfig } from '../types';

interface FooterProps {
  config: SiteConfig;
  setActiveSection: (section: string) => void;
  setIsAdmin: (isAdmin: boolean) => void;
  isAdmin: boolean;
  socialLinks: {
    facebook: string;
    kakaotalk: string;
    youtube: string;
    linkedin: string;
  };
}

export default function Footer({
  config,
  setActiveSection,
  setIsAdmin,
  isAdmin,
  socialLinks
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (id: string) => {
    setActiveSection(id);
  };

  return (
    <footer id="site-footer" className="bg-slate-50 text-slate-500 border-t border-slate-100">
      {/* Top Banner with Social Buttons & Call-to-action */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-start">
          <span 
            className="font-sans font-black text-lg tracking-[0.12em] uppercase leading-tight"
            style={{ color: config.primaryColor || '#2F3D8F' }}
          >
            IT CON
          </span>
          <span className="text-[6.5px] font-sans font-semibold text-slate-400 tracking-[0.02em] leading-none mt-1">
            Information Technology Convergence
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">실시간 온라인 연동 채널:</span>
          <div className="flex items-center space-x-2">
            <a
              id="footer-social-kakao"
              href={socialLinks.kakaotalk || 'https://pf.kakao.com'}
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-[#FEE500] hover:opacity-90 transition-opacity flex items-center justify-center text-gray-900 shadow-xs"
              title="카카오톡 채널"
            >
              <span className="text-[11px] font-black">Talk</span>
            </a>
            <a
              id="footer-social-facebook"
              href={socialLinks.facebook || 'https://facebook.com'}
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-[#1877F2] hover:opacity-90 transition-opacity flex items-center justify-center text-white shadow-xs"
              title="페이스북"
            >
              <span className="text-[11px] font-black">Fb</span>
            </a>
            <a
              id="footer-social-linkedin"
              href={socialLinks.linkedin || 'https://linkedin.com'}
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-[#0A66C2] hover:opacity-90 transition-opacity flex items-center justify-center text-white shadow-xs"
              title="링크드인"
            >
              <span className="text-[11px] font-black">In</span>
            </a>
            <a
              id="footer-social-youtube"
              href={socialLinks.youtube || 'https://youtube.com'}
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-[#FF0000] hover:opacity-90 transition-opacity flex items-center justify-center text-white shadow-xs"
              title="유튜브"
            >
              <span className="text-[11px] font-black">YT</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Company Details Column */}
          <div className="col-span-1 lg:col-span-8 space-y-6 text-xs leading-relaxed">
            <h3 className="text-slate-800 font-bold text-sm tracking-tight uppercase">기업 정보 및 연락처</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3.5 gap-x-6 text-slate-500">
              <div className="flex items-start space-x-2.5">
                <Building2 className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                <span>
                  <strong className="text-slate-700 font-bold">상호명 : </strong>(주)아이티콘
                </span>
              </div>
              <div className="flex items-start space-x-2.5">
                <User className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                <span>
                  <strong className="text-slate-700 font-bold">대표자 : </strong>이준형
                </span>
              </div>
              <div className="flex items-start space-x-2.5 md:col-span-2">
                <MapPin className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                <span>
                  <strong className="text-slate-700 font-bold">주소 : </strong>서울시 영등포구 양평로21길 26 아이에스BIZ타워 26층 2601호
                </span>
              </div>
              <div className="flex items-start space-x-2.5">
                <Phone className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                <span>
                  <strong className="text-slate-700 font-bold">대표전화 : </strong>02-2070-3200
                </span>
              </div>
              <div className="flex items-start space-x-2.5">
                <Printer className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                <span>
                  <strong className="text-slate-700 font-bold">팩스 : </strong>02-2070-3210
                </span>
              </div>
              <div className="flex items-start space-x-2.5">
                <Mail className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                <span>
                  <strong className="text-slate-700 font-bold">영업문의 : </strong>
                  <a href="mailto:sales@itcon.kr" className="hover:text-slate-900 underline transition-colors font-semibold">sales@itcon.kr</a>
                </span>
              </div>
              <div className="flex items-start space-x-2.5">
                <FileText className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                <span>
                  <strong className="text-slate-700 font-bold">사업자등록번호 : </strong>114-86-61445
                </span>
              </div>
            </div>
          </div>

          {/* Quick Sitemap Column */}
          <div className="col-span-1 lg:col-span-4 space-y-6">
            <h3 className="text-slate-800 font-bold text-sm tracking-tight uppercase">바로가기</h3>
            
            <div className="grid grid-cols-2 gap-3 text-xs font-semibold">
              <button 
                id="footer-link-home"
                onClick={() => handleLinkClick('home')} 
                className="text-left text-slate-400 hover:text-slate-900 transition-colors cursor-pointer"
              >
                메인 홈
              </button>
              <button 
                id="footer-link-about"
                onClick={() => handleLinkClick('about')} 
                className="text-left text-slate-400 hover:text-slate-900 transition-colors cursor-pointer"
              >
                회사소개
              </button>
              <button 
                id="footer-link-products"
                onClick={() => handleLinkClick('products')} 
                className="text-left text-slate-400 hover:text-slate-900 transition-colors cursor-pointer"
              >
                제품소개
              </button>
              <button 
                id="footer-link-boards"
                onClick={() => handleLinkClick('boards')} 
                className="text-left text-slate-400 hover:text-slate-900 transition-colors cursor-pointer"
              >
                게시판 (공지/고객)
              </button>
              <button 
                id="footer-link-inquiry"
                onClick={() => handleLinkClick('inquiry')} 
                className="text-left text-slate-400 hover:text-slate-900 transition-colors cursor-pointer"
              >
                문의하기/Q&A
              </button>
              <button 
                id="footer-link-admin"
                onClick={() => setIsAdmin(!isAdmin)} 
                className="text-left text-amber-600 hover:text-amber-700 font-bold transition-colors flex items-center space-x-1 cursor-pointer"
              >
                <span>관리자 로그인</span>
                <span className="text-[9px] bg-amber-500/10 px-1 py-0.5 rounded text-amber-600">LIVE</span>
              </button>
            </div>

            <div className="pt-4 border-t border-slate-200 text-[10px] text-slate-400 space-y-1.5 leading-relaxed">
              <p>본 사이트의 모든 텍스트, 제품 정보, 이미지 및 레이아웃은 관리자 대시보드를 통해 100% 실시간 수정 및 저장이 가능합니다.</p>
              <p>최적 해상도: Chrome, Safari, Edge 반응형 지원</p>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-400 gap-4">
          <p>© {currentYear} ITCON. All Rights Reserved. (주)아이티컨</p>
          <div className="flex items-center space-x-1 font-semibold">
            <span>Powered by</span>
            <span className="text-slate-600 font-bold">ITCON Cloud Engine</span>
            <Heart className="w-3 h-3 text-red-500 fill-current mx-0.5" />
            <span>& AI Studio</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
