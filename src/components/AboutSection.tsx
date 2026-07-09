import React, { useState } from 'react';
import { 
  History, Map, Navigation, Train, Bus, Car, Copy, Check, ExternalLink, Award, Users2, Shield, Calendar, Building2 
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
            {/* Beautiful schematic map simulation panel */}
            <div className="col-span-1 lg:col-span-7 bg-blue-50/20 border border-slate-200/80 rounded-2xl p-6 flex flex-col justify-between min-h-[340px] relative overflow-hidden">
              
              {/* Illustrated Grid and Roads */}
              <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
                <div className="absolute top-[25%] left-0 right-0 h-10 bg-slate-200/60 rotate-2 border-y border-slate-300" />
                <div className="absolute top-0 bottom-0 left-[60%] w-12 bg-slate-200/60 -rotate-12 border-x border-slate-300" />
                
                {/* Simulated Subway Line 9 */}
                <div className="absolute bottom-[20%] left-0 right-0 h-2 bg-emerald-500/50" />
                <div className="absolute bottom-[20%] left-[25%] w-4 h-4 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-[8px] text-white font-bold font-sans">9</div>
                <div className="absolute bottom-[20%] left-[75%] w-4 h-4 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-[8px] text-white font-bold font-sans">9</div>
              </div>

              {/* Map Information overlay */}
              <div className="relative z-10 space-y-4">
                <div className="inline-flex items-center space-x-1.5 bg-white border border-slate-100 px-3 py-1 rounded-full shadow-xs">
                  <Navigation className="w-3.5 h-3.5 text-blue-600 fill-current animate-bounce" />
                  <span className="text-[11px] font-bold text-slate-700">ITCON 본사 (아이에스BIZ타워 26층)</span>
                </div>
                
                {/* Visual landmark nodes */}
                <div className="relative w-full h-44 flex items-center justify-center">
                  
                  {/* Target HQ */}
                  <div className="absolute top-[35%] left-[55%] z-20 text-center">
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg animate-soft-pulse mx-auto border-2 border-white"
                      style={{ backgroundColor: config.primaryColor }}
                    >
                      <Building2 className="w-6 h-6" />
                    </div>
                    <p className="text-xs font-black text-slate-800 bg-white border border-slate-200 shadow-sm px-2 py-0.5 rounded-md mt-1.5 inline-block">
                      아이에스BIZ타워 2601호
                    </p>
                  </div>

                  {/* Stations */}
                  <div className="absolute bottom-[18%] left-[20%] z-10 text-center">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center font-bold text-[10px] mx-auto border border-white">
                      선유도
                    </div>
                    <p className="text-[10px] font-bold text-slate-500 mt-1">9호선 5번출구 (도보 7분)</p>
                  </div>

                  <div className="absolute bottom-[18%] left-[70%] z-10 text-center">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500 text-white flex items-center justify-center font-bold text-[10px] mx-auto border border-white">
                      양평역
                    </div>
                    <p className="text-[10px] font-bold text-slate-500 mt-1">5호선 2번출구 (도보 10분)</p>
                  </div>
                </div>
              </div>

              {/* Real Map Outbound Buttons */}
              <div className="relative z-10 flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
                <a
                  id="kakao-map-view-btn"
                  href={`https://map.kakao.com/?q=${encodeURIComponent(addressText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#FEE500] hover:bg-[#FCE000] text-gray-900 font-bold text-xs transition-colors cursor-pointer shadow-xs"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>카카오맵에서 실시간 위치 보기</span>
                </a>
                <a
                  id="kakao-map-route-btn"
                  href="https://map.kakao.com/link/to/ITCON,37.5372,126.8922"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors cursor-pointer shadow-xs"
                >
                  <Navigation className="w-4 h-4" />
                  <span>카카오맵 스마트 길찾기</span>
                </a>
              </div>
            </div>

            {/* Travel Directions Sidebar Guide */}
            <div className="col-span-1 lg:col-span-5 bg-slate-50 border border-slate-100 rounded-2xl p-6 flex flex-col justify-between">
              <div className="space-y-6">
                <h4 className="text-lg font-bold text-slate-800 tracking-tight border-b border-slate-200 pb-2.5">
                  상세 교통 안내 자료
                </h4>

                <div className="space-y-5">
                  {/* Subway */}
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Train className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-slate-800">지하철 이용 시</h5>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        <strong className="text-emerald-600 font-bold">9호선 선유도역 5번 출구</strong>에서 나와 400m 직진 후, 사거리에서 우회전하여 150m (도보 약 7분 소요)<br/>
                        <strong className="text-indigo-600 font-bold">5호선 양평역 2번 출구</strong>에서 관악고등학교 방면 600m 직진 (도보 약 10분 소요)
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
                        <strong>관악고등학교 정류장 하차:</strong> 지선 5620, 6637번
                      </p>
                    </div>
                  </div>

                  {/* Car */}
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Car className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-slate-800">승용차 및 주차 등록</h5>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        네비게이션에 <strong>'아이에스비즈타워 양평'</strong> 혹은 주소 검색.<br/>
                        건물 내 지하 1층부터 지하 4층까지 완비된 여유로운 주차 공간을 무료로 제공합니다. (방문 수속 시 안내데스크 또는 당사 2601호에서 무료 주차 등록 가능)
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
