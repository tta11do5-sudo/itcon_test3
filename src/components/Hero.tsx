import React from 'react';
import { ArrowRight, Cpu, Layers, ShieldCheck, Database, FileKey2 } from 'lucide-react';
import { SiteConfig } from '../types';

interface HeroProps {
  config: SiteConfig;
  setActiveSection: (section: string) => void;
}

export default function Hero({ config, setActiveSection }: HeroProps) {
  const handleScrollTo = (id: string) => {
    setActiveSection(id);
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center bg-white overflow-hidden"
    >
      {/* Dynamic Modern Background Grids */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.35]">
        {/* Fine square pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:5rem_5rem]" />
        
        {/* Soft Radial blue gradient overlay from the top-right */}
        <div 
          className="absolute -top-40 -right-40 w-[60rem] h-[60rem] rounded-full blur-3xl opacity-20"
          style={{ backgroundImage: `radial-gradient(circle, ${config.primaryColor}22 0%, transparent 70%)` }}
        />
        {/* Soft Radial blue gradient overlay from bottom-left */}
        <div 
          className="absolute -bottom-40 -left-40 w-[50rem] h-[50rem] rounded-full blur-3xl opacity-15"
          style={{ backgroundImage: `radial-gradient(circle, ${config.pointColor}11 0%, transparent 70%)` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Hero Text Info */}
          <div className="col-span-1 lg:col-span-7 space-y-6 text-left">
            {/* Animated Enterprise Badge */}
            <div className="inline-flex items-center space-x-2 bg-slate-50 border border-slate-100 px-3.5 py-1.5 rounded-full shadow-xs">
              <span className="flex h-1.5 w-1.5 relative">
                <span 
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ backgroundColor: config.primaryColor }}
                />
                <span 
                  className="relative inline-flex rounded-full h-1.5 w-1.5"
                  style={{ backgroundColor: config.primaryColor }}
                />
              </span>
              <span className="text-[11px] font-bold text-slate-500 tracking-widest uppercase font-display">
                {config.heroBadge}
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-display font-black text-slate-900 tracking-tighter leading-[1.1]">
                {config.heroTitle}
              </h1>
              <p className="text-base sm:text-lg text-slate-500 font-normal leading-relaxed max-w-xl">
                {config.heroSub}
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                id="hero-btn-products"
                onClick={() => handleScrollTo('products')}
                className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl text-white font-bold transition-all duration-300 hover:opacity-95 cursor-pointer shadow-xs"
                style={{ backgroundColor: config.primaryColor }}
              >
                <span>핵심 솔루션 가이드</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                id="hero-btn-inquiry"
                onClick={() => handleScrollTo('inquiry')}
                className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold transition-all duration-300 border border-slate-100 cursor-pointer shadow-xs"
              >
                <span>신속 견적 및 기술 문의</span>
              </button>
            </div>

            {/* Simple stats badges with interactive elements */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-100 max-w-md">
              <div className="space-y-1">
                <p 
                  className="text-2xl sm:text-3xl font-black tracking-tighter font-display"
                  style={{ color: config.primaryColor }}
                >
                  300+
                </p>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">구축 레퍼런스</p>
              </div>
              <div className="space-y-1">
                <p 
                  className="text-2xl sm:text-3xl font-black tracking-tighter font-display"
                  style={{ color: config.pointColor }}
                >
                  99.999%
                </p>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">시스템 가동 보장</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl sm:text-3xl font-black tracking-tighter text-slate-800 font-display">24/7</p>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">실시간 밀착 관제</p>
              </div>
            </div>
          </div>

          {/* Decorative Tech Visual Panel */}
          <div className="col-span-1 lg:col-span-5 relative flex justify-center">
            {/* Interactive Concept Card Stack with Glassmorphism */}
            <div className="relative w-full max-w-[380px] aspect-square rounded-2xl border border-slate-100 shadow-sm bg-white p-7 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-50/40 to-blue-50/10 pointer-events-none" />
              
              {/* Spinning technical vector backings */}
              <div className="absolute -right-16 -top-16 w-48 h-48 rounded-full border border-slate-100/55 animate-spin" style={{ animationDuration: '30s' }} />
              <div className="absolute -right-20 -top-20 w-56 h-56 rounded-full border border-dashed border-slate-200/30 animate-spin" style={{ animationDuration: '15s' }} />

              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-xs animate-soft-pulse"
                    style={{ backgroundColor: config.primaryColor }}
                  >
                    <Cpu className="w-5 h-5" />
                  </div>
                  <span className="text-[9px] font-mono tracking-widest text-slate-400 bg-slate-50 border border-slate-100 rounded-md px-2 py-1">
                    ITCON ENGINE V4.0
                  </span>
                </div>

                <div className="space-y-3 my-auto">
                  <h3 className="text-base font-bold text-slate-800 tracking-tight leading-snug">
                    실시간 데이터 복제 및 무중단 전환 핵심 시나리오
                  </h3>
                  
                  {/* Miniature Interactive Pipeline Animation */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100/80">
                      <div className="flex items-center space-x-2">
                        <Database className="w-3.5 h-3.5 text-slate-400" />
                        <span className="text-xs font-semibold text-slate-600">주서버 (Primary)</span>
                      </div>
                      <span className="text-[9px] font-mono font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                        실시간 복제중
                      </span>
                    </div>

                    <div className="flex justify-center my-0.5">
                      <div className="h-3 w-0.5 bg-dashed border-l border-slate-300" />
                    </div>

                    <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100/80">
                      <div className="flex items-center space-x-2">
                        <FileKey2 className="w-3.5 h-3.5 text-slate-400" />
                        <span className="text-xs font-semibold text-slate-600">문서중앙화 (CloudDocs)</span>
                      </div>
                      <span className="text-[9px] font-mono font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
                        보안 제어 활성
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom decorative stats */}
                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  <div className="flex items-center space-x-2 text-slate-400 text-xs">
                    <ShieldCheck className="w-4 h-4" style={{ color: config.primaryColor }} />
                    <span className="font-semibold text-[11px]">국제 공인 보안 규격 탑재</span>
                  </div>
                  <button 
                    onClick={() => handleScrollTo('about')}
                    className="text-[11px] font-bold transition-all flex items-center space-x-1 cursor-pointer"
                    style={{ color: config.primaryColor }}
                  >
                    <span>인증 내역 확인</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
