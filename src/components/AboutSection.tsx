import React, { useState } from 'react';
import { 
  History, Map, Navigation, Train, Bus, Car, Copy, Check, ExternalLink, Award, Users2, Shield, Calendar, Building2, ArrowRight
} from 'lucide-react';
import { SiteConfig, CompanyHistory } from '../types';

interface AboutSectionProps {
  config: SiteConfig;
  histories: CompanyHistory[];
}

export default function AboutSection({ config, histories }: AboutSectionProps) {
  const [activeYearId, setActiveYearId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const addressText = "서울시 영등포구 양평로21길 26 아이에스BIZ타워 26층 2601호";

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(addressText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentActiveId = activeYearId && histories.some(h => h.id === activeYearId)
    ? activeYearId
    : (histories[0]?.id || null);

  const selectedHistory = histories.find(h => h.id === currentActiveId) || histories[0];

  return (
    <section id="about" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Headings */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <span 
            className="text-xs font-bold uppercase tracking-widest font-display"
            style={{ color: config.primaryColor }}
          >
            COMPANY PROFILE
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
            {config.aboutTitle}
          </h2>
          <p className="text-slate-500 font-medium text-lg">
            {config.aboutSub}
          </p>
        </div>

        {/* Company Core Description & CEO Greeting */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-24">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-slate-800 tracking-tight flex items-center space-x-2">
              <span className="w-1.5 h-6 rounded-full" style={{ backgroundColor: config.primaryColor }} />
              <span>소개 및 이념</span>
            </h3>
            <p className="text-slate-600 leading-relaxed text-base whitespace-pre-line">
              {config.aboutContent}
            </p>

            {/* Values badges */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-center">
                <Shield className="w-6 h-6 mx-auto mb-2" style={{ color: config.primaryColor }} />
                <p className="text-sm font-bold text-slate-800">철저한 보안</p>
                <p className="text-[10px] text-slate-500 mt-1">기업 중요 자산 통제</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-center">
                <Users2 className="w-6 h-6 mx-auto mb-2" style={{ color: config.pointColor }} />
                <p className="text-sm font-bold text-slate-800">고객 밀착</p>
                <p className="text-[10px] text-slate-500 mt-1">24시간 핫라인 대응</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-center">
                <Award className="w-6 h-6 mx-auto mb-2" style={{ color: config.primaryColor }} />
                <p className="text-sm font-bold text-slate-800">기술 선도</p>
                <p className="text-[10px] text-slate-500 mt-1">연구소 중심 기술 특허</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-8 space-y-6">
            <h3 className="text-2xl font-bold text-slate-800 tracking-tight flex items-center space-x-2">
              <span className="w-1.5 h-6 rounded-full" style={{ backgroundColor: config.pointColor }} />
              <span>CEO 메시지</span>
            </h3>
            <div className="relative">
              <span className="absolute top-0 left-0 text-6xl text-slate-200 font-serif pointer-events-none">“</span>
              <p className="text-slate-600 leading-relaxed text-base whitespace-pre-line pl-6 pt-4 italic">
                {config.ceoGreeting}
              </p>
            </div>
          </div>
        </div>

        {/* Company History Section */}
        <div className="mb-24">
          <div className="flex items-center space-x-3 mb-10">
            <History className="w-6 h-6" style={{ color: config.primaryColor }} />
            <h3 className="text-2xl font-bold text-slate-800 tracking-tight">ITCON 연혁</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Timeline sidebar */}
            <div className="col-span-1 lg:col-span-4 flex lg:flex-col overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 gap-3 border-b lg:border-b-0 lg:border-r border-slate-100 pr-0 lg:pr-6 scrollbar-thin">
              {histories.map((item) => {
                const isActive = item.id === currentActiveId;
                return (
                  <button
                    id={`history-tab-${item.id}`}
                    key={item.id}
                    onClick={() => setActiveYearId(item.id)}
                    className={`flex-1 lg:flex-none text-left px-5 py-4 rounded-xl transition-all duration-300 font-display flex items-center justify-between group cursor-pointer whitespace-nowrap lg:whitespace-normal shrink-0 ${
                      isActive 
                        ? 'text-white shadow-md' 
                        : 'bg-slate-50 border border-slate-100 text-slate-600 hover:bg-slate-100'
                    }`}
                    style={{
                      backgroundColor: isActive ? config.primaryColor : undefined
                    }}
                  >
                    <div className="flex items-center space-x-3">
                      <Calendar className={`w-4 h-4 ${isActive ? 'text-white/80' : 'text-slate-400'}`} />
                      <span className="font-extrabold text-lg">{item.year}년</span>
                    </div>
                    <span className={`text-xs ${isActive ? 'text-white/80' : 'text-slate-400 group-hover:translate-x-1 transition-transform'}`}>
                      {isActive ? '진행 사항' : '자세히 보기'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected History detail panel with slide-in feel */}
            <div className="col-span-1 lg:col-span-8 bg-slate-50 border border-slate-100 rounded-2xl p-8 relative overflow-hidden min-h-[180px]">
              <div className="absolute right-0 bottom-0 text-slate-100/40 pointer-events-none translate-y-6 translate-x-6">
                <History className="w-48 h-48" />
              </div>
              
              {selectedHistory ? (
                <div className="relative z-10 space-y-4">
                  <span className="inline-block text-xs font-bold text-white px-3 py-1 rounded-full uppercase tracking-wider" style={{ backgroundColor: config.pointColor }}>
                    ITCON {selectedHistory.year} ACHIEVEMENT
                  </span>
                  <h4 className="text-xl font-bold text-slate-800 tracking-tight leading-snug">
                    {selectedHistory.title}
                  </h4>
                  <p className="text-slate-600 leading-relaxed text-sm max-w-2xl">
                    {selectedHistory.description}
                  </p>
                </div>
              ) : (
                <p className="text-slate-400 text-sm">연혁 정보를 선택해 주세요.</p>
              )}
            </div>
          </div>
        </div>

        {/* Kakao Map Information Block */}
        <div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div className="flex items-center space-x-3">
              <Map className="w-6 h-6" style={{ color: config.primaryColor }} />
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight">찾아오시는 길 (카카오맵 안내)</h3>
            </div>
            
            {/* Address copier */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-lg text-slate-500 max-w-xs sm:max-w-md truncate">
                {addressText}
              </span>
              <button
                id="copy-address-btn"
                onClick={handleCopyAddress}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-all cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-600">복사 완료!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>주소 복사</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Real Interactive Map Panel with Korean Local Map Integrations */}
            <div className="col-span-1 lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between min-h-[420px] shadow-sm relative overflow-hidden">
              
              {/* Map Title Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-bold text-slate-700">실시간 지도 (아이에스BIZ타워 1차)</span>
                </div>
                <div className="text-[11px] font-medium text-slate-400">
                  9호선 선유도역 7번 출구 도보 3분
                </div>
              </div>

              {/* Map Frame Container */}
              <div className="w-full grow h-[260px] rounded-xl overflow-hidden border border-slate-150 relative bg-slate-50 shadow-inner">
                <iframe
                  src="https://maps.google.com/maps?q=%EC%84%9C%EC%9A%B8%EC%8B%9C%20%EC%92%81%EB%93%B1%ED%8F%AC%EA%B5%AC%20%EC%96%91%ED%8F%89%EB%A1%9C21%EA%B8%B8%2026%20%EC%95%84%EC%9D%B4%EC%97%90%EC%8A%A4%EB%B9%84%EC%A6%88%ED%83%80%EC%9B%8C&t=&z=17&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  title="(주)아이티콘 본사 위치"
                />
              </div>

              {/* Real Map Outbound Buttons */}
              <div className="flex flex-wrap items-center gap-2 pt-3.5 mt-3 border-t border-slate-100">
                <a
                  id="kakao-map-view-btn"
                  href={`https://map.kakao.com/?q=${encodeURIComponent(addressText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl bg-[#FEE500] hover:bg-[#FCE000] text-slate-900 font-bold text-xs transition-all cursor-pointer shadow-xs"
                >
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  <span>카카오맵 위치</span>
                </a>
                <a
                  id="kakao-map-route-btn"
                  href="https://map.kakao.com/link/to/(주)아이티콘,37.538556,126.891334"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl bg-[#FEE500]/20 hover:bg-[#FEE500]/35 text-amber-950 font-bold text-xs transition-all cursor-pointer border border-[#FEE500]/55"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#e69d00] shrink-0" />
                  <span>카카오 빠른길찾기</span>
                </a>
                <a
                  id="naver-map-view-btn"
                  href={`https://map.naver.com/v5/search/${encodeURIComponent(addressText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl bg-[#03C75A] hover:bg-[#02b350] text-white font-bold text-xs transition-all cursor-pointer shadow-xs ml-auto"
                >
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  <span>네이버 지도 위치</span>
                </a>
              </div>
            </div>

            {/* Travel Directions Sidebar Guide */}
            <div className="col-span-1 lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
              <div className="space-y-6">
                <h4 className="text-lg font-bold text-slate-800 tracking-tight border-b border-slate-200 pb-2.5">
                  상세 교통 안내
                </h4>

                <div className="space-y-5">
                  {/* Subway */}
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Train className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-slate-800">지하철 이용 시</h5>
                      <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                        <strong className="text-amber-600 font-bold bg-amber-50 border border-amber-100 px-1.5 py-0.5 rounded-md">9호선 선유도역 7번 출구</strong>에서 나와서 그대로 <strong className="text-slate-800 font-bold">직진</strong>하시면 도보 약 <strong className="text-slate-800 font-bold">3분</strong> 거리에 위치하고 있습니다.
                      </p>
                    </div>
                  </div>

                  {/* Bus */}
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Bus className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-slate-800">시내버스 이용 시</h5>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        <strong>한신아파트/선유도역 정류장 하차:</strong> 지선 7612, 간선 603, 일반 70-2번<br/>
                        <strong>선유도역/롯데제과 정류장 하차:</strong> 지선 5620, 6637번
                      </p>
                    </div>
                  </div>

                  {/* Car */}
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Car className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-slate-800">승용차 및 주차 등록</h5>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        네비게이션에 <strong>주소 혹은 아이에스비즈타워1차</strong> 검색.<br/>
                        건물 내 쾌적한 주차 공간이 마련되어 있으며,<br/>
                        방문객 주차는 <strong>1시간 무료 지원</strong>이 가능합니다.<br/>
                        (본사 방문시 말씀해 주시면 주차 등록 해드립니다.)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer contact link */}
              <div className="mt-6 pt-4 border-t border-slate-200/60 text-xs text-slate-400">
                <span>긴급 길안내 및 방문 연락: </span>
                <a href="tel:02-2070-3200" className="font-bold text-slate-700 hover:underline">02-2070-3200</a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
