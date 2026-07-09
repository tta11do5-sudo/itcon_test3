import React, { useState } from 'react';
import { 
  Settings, Palette, FileText, MessageSquare, Globe, Share2, Database, Save, RotateCcw, Copy, Check, ShieldAlert, Key, HelpCircle, CheckCircle, RefreshCcw, Eye, Plus, Trash2, Edit 
} from 'lucide-react';
import { SiteConfig, CompanyHistory, Product, BoardPost } from '../types';

interface AdminDashboardProps {
  config: SiteConfig;
  onUpdateConfig: (config: SiteConfig) => void;
  histories: CompanyHistory[];
  onUpdateHistories: (histories: CompanyHistory[]) => void;
  posts: BoardPost[];
  onAddPost: (post: Omit<BoardPost, 'id' | 'createdAt'>) => void;
  onDeletePost: (id: string) => void;
  onAnswerInquiry: (id: string, answer: string) => void;
  onResetToDefault: () => void;
  socialLinks: {
    facebook: string;
    kakaotalk: string;
    youtube: string;
    linkedin: string;
  };
  onUpdateSocialLinks: (links: any) => void;
}

export default function AdminDashboard({
  config,
  onUpdateConfig,
  histories,
  onUpdateHistories,
  posts,
  onAddPost,
  onDeletePost,
  onAnswerInquiry,
  onResetToDefault,
  socialLinks,
  onUpdateSocialLinks
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'design' | 'contents' | 'posts' | 'seo' | 'backup'>('design');

  // Text state copies to avoid sluggish typing
  const [logoText, setLogoText] = useState(config.logoText);
  const [primaryColor, setPrimaryColor] = useState(config.primaryColor);
  const [pointColor, setPointColor] = useState(config.pointColor);
  const [fontFamily, setFontFamily] = useState(config.fontFamily);

  // Hero contents
  const [heroTitle, setHeroTitle] = useState(config.heroTitle);
  const [heroSub, setHeroSub] = useState(config.heroSub);
  const [heroBadge, setHeroBadge] = useState(config.heroBadge);

  // About contents
  const [aboutTitle, setAboutTitle] = useState(config.aboutTitle);
  const [aboutSub, setAboutSub] = useState(config.aboutSub);
  const [aboutContent, setAboutContent] = useState(config.aboutContent);
  const [ceoGreeting, setCeoGreeting] = useState(config.ceoGreeting);

  // SEO
  const [seoTitle, setSeoTitle] = useState(config.seoTitle);
  const [seoDescription, setSeoDescription] = useState(config.seoDescription);
  const [seoKeywords, setSeoKeywords] = useState(config.seoKeywords);
  const [ogImage, setOgImage] = useState(config.ogImage);

  // Social Links
  const [kakaotalk, setKakaotalk] = useState(socialLinks.kakaotalk);
  const [facebook, setFacebook] = useState(socialLinks.facebook);
  const [linkedin, setLinkedin] = useState(socialLinks.linkedin);
  const [youtube, setYoutube] = useState(socialLinks.youtube);

  // Inquiry Answer state
  const [answeringInquiryId, setAnsweringInquiryId] = useState<string | null>(null);
  const [inquiryAnswerText, setInquiryAnswerText] = useState('');

  // Create Notice/Post within Admin Dashboard
  const [newPostTab, setNewPostTab] = useState<'notice' | 'customer'>('notice');
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostAuthor, setNewPostAuthor] = useState('');

  // Backup states
  const [exportCopied, setExportCopied] = useState(false);
  const [importJson, setImportJson] = useState('');

  // Saved feedback
  const [saveFeedback, setSaveFeedback] = useState(false);

  const handleSaveDesign = () => {
    onUpdateConfig({
      ...config,
      logoText,
      primaryColor,
      pointColor,
      fontFamily
    });
    triggerFeedback();
  };

  const handleSaveContents = () => {
    onUpdateConfig({
      ...config,
      heroTitle,
      heroSub,
      heroBadge,
      aboutTitle,
      aboutSub,
      aboutContent,
      ceoGreeting
    });
    triggerFeedback();
  };

  const handleSaveSEOAndSocial = () => {
    onUpdateConfig({
      ...config,
      seoTitle,
      seoDescription,
      seoKeywords,
      ogImage
    });
    onUpdateSocialLinks({
      kakaotalk,
      facebook,
      linkedin,
      youtube
    });
    triggerFeedback();
  };

  const triggerFeedback = () => {
    setSaveFeedback(true);
    setTimeout(() => setSaveFeedback(false), 2000);
  };

  const handleInquiryReplySubmit = (e: React.FormEvent, id: string) => {
    e.preventDefault();
    if (!inquiryAnswerText.trim()) return;
    onAnswerInquiry(id, inquiryAnswerText);
    setAnsweringInquiryId(null);
    setInquiryAnswerText('');
    triggerFeedback();
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostContent.trim() || !newPostAuthor.trim()) return;
    onAddPost({
      boardType: newPostTab,
      title: newPostTitle,
      content: newPostContent,
      author: newPostAuthor
    });
    setNewPostTitle('');
    setNewPostContent('');
    setNewPostAuthor('');
    triggerFeedback();
  };

  const handleExportConfig = () => {
    const fullBackup = {
      config,
      histories,
      posts,
      socialLinks
    };
    navigator.clipboard.writeText(JSON.stringify(fullBackup, null, 2));
    setExportCopied(true);
    setTimeout(() => setExportCopied(false), 2000);
  };

  const handleImportConfig = () => {
    try {
      const parsed = JSON.parse(importJson);
      if (parsed.config) onUpdateConfig(parsed.config);
      if (parsed.histories) onUpdateHistories(parsed.histories);
      if (parsed.socialLinks) onUpdateSocialLinks(parsed.socialLinks);
      alert('백업 데이터 복원 성공!');
      setImportJson('');
    } catch(err) {
      alert('올바르지 않은 JSON 포맷입니다. 형식을 확인해 주세요.');
    }
  };

  // Color Presets for Enterprise IT
  const colorPresets = [
    { name: '신뢰의 블루 (ITCON 기본)', primary: '#0A58CA', point: '#17A2B8' },
    { name: '보안의 네이비 (엔터프라이즈)', primary: '#0B2545', point: '#134074' },
    { name: '미래지향 사이버 (다크톤 블루)', primary: '#1E3A8A', point: '#3B82F6' },
    { name: '스마트 테크 그레이', primary: '#1E293B', point: '#475569' }
  ];

  const applyColorPreset = (pri: string, poi: string) => {
    setPrimaryColor(pri);
    setPointColor(poi);
  };

  return (
    <section id="admin-panel" className="py-16 bg-slate-100 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Alert for Admin */}
        <div className="bg-amber-500 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12 shadow-md">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center space-x-2">
              <Settings className="w-6 h-6 animate-spin" style={{ animationDuration: '8s' }} />
              <span className="font-bold text-base tracking-wide uppercase font-display">ITCON Live Customize Engine</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">ITCON 실시간 관리자 대시보드 활성화 상태</h2>
            <p className="text-amber-50 text-xs font-medium leading-relaxed">
              본 모드에서는 텍스트 문구, 테마 컬러, 폰트, 공지사항 등록 및 고객 기술 문의에 대한 실시간 답변 작성이 가능합니다. 수정 사항은 브라우저 세션에 즉각적으로 안전히 유지(localStorage)됩니다.
            </p>
          </div>
          
          <button
            id="admin-reset-defaults-btn"
            onClick={() => {
              if (confirm('홈페이지 설정, 제품 정보, 연혁 및 작성한 모든 게시글을 초기 기본값으로 완전히 되돌리시겠습니까?')) {
                onResetToDefault();
                window.location.reload();
              }
            }}
            className="px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center space-x-2 transition-all cursor-pointer shadow-sm shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            <span>기본 데이터 초기화</span>
          </button>
        </div>

        {/* Dashboard Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Dashboard Left Tab Selectors */}
          <div className="col-span-1 lg:col-span-3 flex lg:flex-col overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 gap-2 border-b lg:border-b-0 lg:border-r border-slate-200/60 pr-0 lg:pr-6">
            
            <button
              id="admin-tab-design"
              onClick={() => setActiveTab('design')}
              className={`flex-1 lg:flex-none text-left px-4 py-3.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-3 cursor-pointer whitespace-nowrap ${
                activeTab === 'design' 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/50'
              }`}
            >
              <Palette className="w-4 h-4" />
              <span>1. 테마 & 색상 디자인</span>
            </button>

            <button
              id="admin-tab-contents"
              onClick={() => setActiveTab('contents')}
              className={`flex-1 lg:flex-none text-left px-4 py-3.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-3 cursor-pointer whitespace-nowrap ${
                activeTab === 'contents' 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/50'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>2. 텍스트 & 문구 편집</span>
            </button>

            <button
              id="admin-tab-posts"
              onClick={() => setActiveTab('posts')}
              className={`flex-1 lg:flex-none text-left px-4 py-3.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-3 cursor-pointer whitespace-nowrap ${
                activeTab === 'posts' 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/50'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>3. 게시판 & 문의 답변 관리</span>
            </button>

            <button
              id="admin-tab-seo"
              onClick={() => setActiveTab('seo')}
              className={`flex-1 lg:flex-none text-left px-4 py-3.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-3 cursor-pointer whitespace-nowrap ${
                activeTab === 'seo' 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/50'
              }`}
            >
              <Globe className="w-4 h-4" />
              <span>4. SEO 도구 & SNS 연동</span>
            </button>

            <button
              id="admin-tab-backup"
              onClick={() => setActiveTab('backup')}
              className={`flex-1 lg:flex-none text-left px-4 py-3.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-3 cursor-pointer whitespace-nowrap ${
                activeTab === 'backup' 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/50'
              }`}
            >
              <Database className="w-4 h-4" />
              <span>5. 백업 데이터 내보내기</span>
            </button>

          </div>

          {/* Dashboard Right Form Workspace */}
          <div className="col-span-1 lg:col-span-9 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
            
            {/* 1. DESIGN CONFIGURATION */}
            {activeTab === 'design' && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="text-base font-bold text-slate-800">ITCON 브랜드 정체성 및 컬러 테마 지정</h3>
                  <p className="text-xs text-slate-500 mt-1">배경색인 하얀색을 고수하면서, 메인 컬러와 서브 컬러를 통해 고급스러운 무드를 구성할 수 있습니다.</p>
                </div>

                {/* Color Presets */}
                <div className="space-y-2.5">
                  <label className="block text-[11px] font-bold text-slate-500 uppercase">원클릭 프리미엄 컬러 조합</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {colorPresets.map((preset, i) => (
                      <button
                        id={`preset-color-${i}`}
                        key={i}
                        type="button"
                        onClick={() => applyColorPreset(preset.primary, preset.point)}
                        className="p-3.5 rounded-xl border border-slate-200/60 flex items-center justify-between text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        <span>{preset.name}</span>
                        <div className="flex space-x-1.5 shrink-0">
                          <span className="w-5 h-5 rounded-full border border-white shadow-xs" style={{ backgroundColor: preset.primary }} />
                          <span className="w-5 h-5 rounded-full border border-white shadow-xs" style={{ backgroundColor: preset.point }} />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Color Pickers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">메인 브랜드 블루 컬러 (Primary Color)</label>
                    <div className="flex items-center space-x-2.5">
                      <input 
                        id="primary-color-input"
                        type="color" 
                        value={primaryColor} 
                        onChange={(e) => setPrimaryColor(e.target.value)} 
                        className="w-10 h-10 rounded-lg cursor-pointer border-0 p-0"
                      />
                      <input 
                        id="primary-color-hex"
                        type="text" 
                        value={primaryColor} 
                        onChange={(e) => setPrimaryColor(e.target.value)} 
                        className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-xs font-mono font-bold"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">서브 포인트 컬러 (Point Color)</label>
                    <div className="flex items-center space-x-2.5">
                      <input 
                        id="point-color-input"
                        type="color" 
                        value={pointColor} 
                        onChange={(e) => setPointColor(e.target.value)} 
                        className="w-10 h-10 rounded-lg cursor-pointer border-0 p-0"
                      />
                      <input 
                        id="point-color-hex"
                        type="text" 
                        value={pointColor} 
                        onChange={(e) => setPointColor(e.target.value)} 
                        className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-xs font-mono font-bold"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Logo typography text customization */}
                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">상단 로고 텍스트</label>
                    <input
                      id="logo-text-input"
                      type="text"
                      value={logoText}
                      onChange={(e) => setLogoText(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-bold"
                    />
                  </div>

                  {/* Fonts family select */}
                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold text-slate-500 uppercase">웹 폰트 타이포그래피 매핑</label>
                    <select
                      id="font-family-select"
                      value={fontFamily}
                      onChange={(e) => setFontFamily(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold bg-white"
                    >
                      <option value="sans">Inter (인터네셔널 깔끔한 산세리프)</option>
                      <option value="display">Space Grotesk (고급 테크풍 디스플레이 헤딩)</option>
                      <option value="mono">JetBrains Mono (개발자 지향 정밀 모노 타이포)</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t border-slate-100">
                  <button
                    id="save-design-btn"
                    onClick={handleSaveDesign}
                    className="px-6 py-3 rounded-xl text-white font-bold text-xs flex items-center space-x-1.5 transition-all cursor-pointer shadow-sm"
                    style={{ backgroundColor: primaryColor }}
                  >
                    <Save className="w-4 h-4" />
                    <span>브랜드 디자인 세팅 적용</span>
                  </button>
                </div>
              </div>
            )}

            {/* 2. TEXTS & CONTENTS CUSTOMIZATION */}
            {activeTab === 'contents' && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="text-base font-bold text-slate-800">웹사이트 주요 본문 및 표제 글귀 수정</h3>
                  <p className="text-xs text-slate-500 mt-1">ITCON의 핵심 가치와 연혁, CEO 메시지를 원하는 한국어 단어로 자유롭게 작명 및 튜닝 가능합니다.</p>
                </div>

                {/* Hero section */}
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-slate-800 border-l-2 border-blue-600 pl-2">메인 홈 히어로 섹션</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-1">
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">상위 배지 텍스트</label>
                      <input
                        id="hero-badge-input"
                        type="text"
                        value={heroBadge}
                        onChange={(e) => setHeroBadge(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">메인 볼드 타이틀 표제</label>
                      <input
                        id="hero-title-input"
                        type="text"
                        value={heroTitle}
                        onChange={(e) => setHeroTitle(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-bold"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 mb-1">히어로 상세 가이드 문구</label>
                    <textarea
                      id="hero-sub-input"
                      rows={2}
                      value={heroSub}
                      onChange={(e) => setHeroSub(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-medium resize-none leading-relaxed"
                    />
                  </div>
                </div>

                {/* About section */}
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <h4 className="text-sm font-bold text-slate-800 border-l-2 border-teal-500 pl-2">회사소개 섹션</h4>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">소개 소제목</label>
                      <input
                        id="about-title-input"
                        type="text"
                        value={aboutTitle}
                        onChange={(e) => setAboutTitle(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">소개 요약문</label>
                      <input
                        id="about-sub-input"
                        type="text"
                        value={aboutSub}
                        onChange={(e) => setAboutSub(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">상세 강점 기술 설명 본문</label>
                      <textarea
                        id="about-content-input"
                        rows={4}
                        value={aboutContent}
                        onChange={(e) => setAboutContent(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-medium resize-none leading-relaxed"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">대표이사 CEO 메시지 서명문</label>
                      <textarea
                        id="ceo-greeting-input"
                        rows={3}
                        value={ceoGreeting}
                        onChange={(e) => setCeoGreeting(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-medium resize-none leading-relaxed"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t border-slate-100">
                  <button
                    id="save-texts-btn"
                    onClick={handleSaveContents}
                    className="px-6 py-3 rounded-xl text-white font-bold text-xs flex items-center space-x-1.5 transition-all cursor-pointer shadow-sm"
                    style={{ backgroundColor: config.primaryColor }}
                  >
                    <Save className="w-4 h-4" />
                    <span>텍스트 문구 전반적 저장</span>
                  </button>
                </div>
              </div>
            )}

            {/* 3. POSTS & Q&A REPLIES MANAGER */}
            {activeTab === 'posts' && (
              <div className="space-y-8">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="text-base font-bold text-slate-800">게시판 리스트 및 상담 답변 저술 엔진</h3>
                  <p className="text-xs text-slate-500 mt-1">접수된 문의사항에 공식 가이드 답변을 달아 상태를 업데이트하고 공지사항을 생성할 수 있습니다.</p>
                </div>

                {/* Section A: Create Board Post */}
                <form onSubmit={handleCreatePost} className="p-5 rounded-2xl border border-slate-100 bg-slate-50/50 space-y-4">
                  <h4 className="text-xs font-bold text-slate-700 flex items-center space-x-1.5">
                    <Plus className="w-4 h-4 text-blue-600" />
                    <span>신규 공지사항 / 고객 평가 직접 등록</span>
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">게시판 채널 선택</label>
                      <select
                        value={newPostTab}
                        onChange={(e) => setNewPostTab(e.target.value as any)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold bg-white"
                      >
                        <option value="notice">공지사항 (Notice)</option>
                        <option value="customer">고객게시판 (Review)</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">제목</label>
                      <input
                        type="text"
                        required
                        placeholder="제목을 입력하세요"
                        value={newPostTitle}
                        onChange={(e) => setNewPostTitle(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                    <div className="sm:col-span-3">
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">본문 상세 내역</label>
                      <input
                        type="text"
                        required
                        placeholder="글 내용을 상세히 작성하세요"
                        value={newPostContent}
                        onChange={(e) => setNewPostContent(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">작성자명</label>
                      <input
                        type="text"
                        required
                        placeholder="관리자 / 고객명"
                        value={newPostAuthor}
                        onChange={(e) => setNewPostAuthor(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold bg-white"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl text-white font-bold text-[11px] cursor-pointer"
                      style={{ backgroundColor: config.primaryColor }}
                    >
                      게시글 업로드
                    </button>
                  </div>
                </form>

                {/* Section B: Reply to inquiries */}
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <h4 className="text-sm font-bold text-slate-800">Q&A 기술 문의 실시간 답변 달기</h4>
                  
                  <div className="space-y-3">
                    {posts.filter(p => p.boardType === 'inquiry').map((inq) => (
                      <div key={inq.id} className="p-4 rounded-xl border border-slate-200 bg-white space-y-3 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center space-x-2">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              inq.status === 'answered' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                            }`}>
                              {inq.status === 'answered' ? '답변 완료' : '답변 대기'}
                            </span>
                            <span className="font-extrabold text-slate-800 truncate max-w-sm">{inq.title}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-slate-400 text-[10px] font-medium font-mono">
                            <span>작성자: {inq.author}</span>
                            <span>|</span>
                            <span>{inq.createdAt}</span>
                          </div>
                        </div>

                        {/* Question content quote */}
                        <p className="bg-slate-50/70 p-3 rounded-lg text-[11px] text-slate-600 border border-slate-100 leading-relaxed whitespace-pre-line">
                          {inq.content}
                        </p>

                        {/* Existing reply display */}
                        {inq.status === 'answered' && answeringInquiryId !== inq.id && (
                          <div className="bg-blue-50/30 p-3 rounded-lg text-[11px] border border-blue-50 leading-relaxed text-slate-600">
                            <strong className="text-blue-800 block mb-1">기존 작성한 답변 내용:</strong>
                            <p className="whitespace-pre-line">{inq.answer}</p>
                          </div>
                        )}

                        {/* Reply editor */}
                        {answeringInquiryId === inq.id ? (
                          <form onSubmit={(e) => handleInquiryReplySubmit(e, inq.id)} className="space-y-2.5 pt-2 border-t border-slate-100">
                            <label className="block text-[10px] font-bold text-blue-600">ITCON 엔지니어의 공식 권장 견적/답변 내용 작성</label>
                            <textarea
                              required
                              rows={4}
                              placeholder="답변 내용을 작성해 주세요."
                              value={inquiryAnswerText}
                              onChange={(e) => setInquiryAnswerText(e.target.value)}
                              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none resize-none leading-relaxed"
                            />
                            <div className="flex justify-end space-x-1.5">
                              <button
                                type="button"
                                onClick={() => setAnsweringInquiryId(null)}
                                className="px-3 py-1.5 border border-slate-200 rounded-lg text-[10px] font-bold bg-white"
                              >
                                취소
                              </button>
                              <button
                                type="submit"
                                className="px-4 py-1.5 text-white rounded-lg text-[10px] font-bold cursor-pointer"
                                style={{ backgroundColor: config.primaryColor }}
                              >
                                답변 등록 및 상태 갱신
                              </button>
                            </div>
                          </form>
                        ) : (
                          <div className="flex justify-end space-x-2">
                            <button
                              type="button"
                              onClick={() => {
                                setAnsweringInquiryId(inq.id);
                                setInquiryAnswerText(inq.answer || '');
                              }}
                              className="px-3.5 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-[10px] flex items-center space-x-1 cursor-pointer"
                            >
                              <Edit className="w-3.5 h-3.5" />
                              <span>{inq.status === 'answered' ? '답변 내용 수정' : '상세 엔지니어 답변 달기'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (confirm('이 문의글을 삭제하시겠습니까?')) {
                                  onDeletePost(inq.id);
                                }
                              }}
                              className="px-3.5 py-1.5 rounded-lg text-red-600 hover:bg-red-50 border border-red-100 font-bold text-[10px] flex items-center space-x-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>문의 삭제</span>
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 4. SEO & SOCIAL MEDIA CONNECTIONS */}
            {activeTab === 'seo' && (
              <div className="space-y-8">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="text-base font-bold text-slate-800">SEO 검색 엔진 최적화 및 소셜 연동 패널</h3>
                  <p className="text-xs text-slate-500 mt-1">포털사이트 노출 제목, 키워드, 그리고 카카오톡 공유 시 표시되는 오픈그래프 카드 이미지를 정밀 구성합니다.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                  {/* Inputs */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-slate-800 border-b border-slate-100 pb-1.5 uppercase tracking-wider">검색 메타데이터 조정</h4>
                    
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">HTML 브라우저 탭 타이틀 (Title Tag)</label>
                      <input
                        id="seo-title-input"
                        type="text"
                        value={seoTitle}
                        onChange={(e) => setSeoTitle(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">검색 상세 설명문 (Meta Description)</label>
                      <textarea
                        id="seo-desc-input"
                        rows={2}
                        value={seoDescription}
                        onChange={(e) => setSeoDescription(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold resize-none leading-relaxed"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">웹 포털 핵심 태그 키워드 (Keywords)</label>
                      <input
                        id="seo-keywords-input"
                        type="text"
                        value={seoKeywords}
                        onChange={(e) => setSeoKeywords(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">오픈그래프 대표 이미지 URL (OG Image)</label>
                      <input
                        id="seo-og-image-input"
                        type="text"
                        value={ogImage}
                        onChange={(e) => setOgImage(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold font-mono"
                      />
                    </div>
                  </div>

                  {/* Google & Kakao Snippet Visual Preview Card */}
                  <div className="space-y-6 bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">포털 및 소셜 미디어 배포 모의 실사</h4>
                    
                    {/* Google Search simulator */}
                    <div className="space-y-1.5 p-4 rounded-xl bg-white border border-slate-200">
                      <p className="text-[10px] text-slate-400 font-mono">Google 모바일 검색결과 미리보기</p>
                      <div className="space-y-0.5">
                        <span className="text-[11px] text-slate-500 block truncate">https://itcon.kr/home</span>
                        <span className="text-sm font-semibold text-[#1a0dab] hover:underline block truncate leading-tight">
                          {seoTitle}
                        </span>
                        <span className="text-xs text-[#4d5156] line-clamp-2 leading-relaxed">
                          {seoDescription}
                        </span>
                      </div>
                    </div>

                    {/* Kakao share card simulator */}
                    <div className="space-y-1.5 p-4 rounded-xl bg-white border border-slate-200">
                      <p className="text-[10px] text-slate-400 font-mono">카카오톡 링크 공유 미리보기</p>
                      <div className="max-w-[240px] border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                        <img 
                          src={ogImage} 
                          alt="Kakao OG preview" 
                          className="w-full h-24 object-cover" 
                          referrerPolicy="no-referrer"
                        />
                        <div className="p-3 bg-slate-50 space-y-1 text-left">
                          <strong className="text-[11px] font-bold text-slate-800 block truncate leading-tight">{logoText}</strong>
                          <span className="text-[10px] text-slate-500 block line-clamp-1 leading-snug">{seoDescription}</span>
                          <span className="text-[9px] text-slate-400 block truncate">itcon.kr</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social media links configuration */}
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">대표 소셜 미디어 연동 링크 설정</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">카카오톡 채널 주소</label>
                      <input
                        type="text"
                        value={kakaotalk}
                        onChange={(e) => setKakaotalk(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono text-slate-700"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">페이스북 채널 주소</label>
                      <input
                        type="text"
                        value={facebook}
                        onChange={(e) => setFacebook(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono text-slate-700"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">링크드인 공식 채널 주소</label>
                      <input
                        type="text"
                        value={linkedin}
                        onChange={(e) => setLinkedin(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono text-slate-700"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">공식 유튜브 동영상 주소</label>
                      <input
                        type="text"
                        value={youtube}
                        onChange={(e) => setYoutube(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono text-slate-700"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t border-slate-100">
                  <button
                    id="save-seo-btn"
                    onClick={handleSaveSEOAndSocial}
                    className="px-6 py-3 rounded-xl text-white font-bold text-xs flex items-center space-x-1.5 transition-all cursor-pointer shadow-sm"
                    style={{ backgroundColor: config.primaryColor }}
                  >
                    <Save className="w-4 h-4" />
                    <span>SEO 메타태그 및 SNS 연동 저장</span>
                  </button>
                </div>
              </div>
            )}

            {/* 5. BACKUP & CONFIGURATION TRANSFER */}
            {activeTab === 'backup' && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="text-base font-bold text-slate-800">ITCON 데이터 백업 및 마이그레이션 도구</h3>
                  <p className="text-xs text-slate-500 mt-1">작성하신 데이터 유실 방지를 위해, 설정을 텍스트 JSON으로 내보내고 필요할 때 즉시 복원 가능합니다.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                  
                  {/* Export */}
                  <div className="space-y-4 p-5 rounded-2xl bg-slate-50 border border-slate-100">
                    <h4 className="text-xs font-bold text-slate-700 flex items-center space-x-1.5">
                      <Share2 className="w-4 h-4 text-blue-600" />
                      <span>현재 사이트 설정 백업 내보내기</span>
                    </h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      현재까지 마크업한 컬러 세팅, 공지사항 내용, 기술 문의 답변 등 사이트 정보 전체를 원클릭으로 클립보드에 복사할 수 있습니다.
                    </p>

                    <button
                      id="export-config-btn"
                      onClick={handleExportConfig}
                      className="w-full py-3 rounded-xl text-white font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-xs"
                      style={{ backgroundColor: config.primaryColor }}
                    >
                      {exportCopied ? (
                        <>
                          <Check className="w-4 h-4 text-white" />
                          <span>백업 JSON 복사 성공!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>백업 텍스트 클립보드 복사</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Import */}
                  <div className="space-y-4 p-5 rounded-2xl bg-slate-50 border border-slate-100">
                    <h4 className="text-xs font-bold text-slate-700 flex items-center space-x-1.5">
                      <RefreshCcw className="w-4 h-4 text-emerald-600" />
                      <span>기존 백업 데이터 복원하기</span>
                    </h4>
                    
                    <textarea
                      rows={3}
                      placeholder="이전에 내보낸 JSON 텍스트를 이곳에 붙여넣기 해 주세요"
                      value={importJson}
                      onChange={(e) => setImportJson(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-[10px] font-mono bg-white focus:outline-none"
                    />

                    <button
                      id="import-config-btn"
                      onClick={handleImportConfig}
                      disabled={!importJson.trim()}
                      className={`w-full py-3 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 transition-all shadow-xs ${
                        importJson.trim()
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer'
                          : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <span>백업 데이터로 사이트 복원</span>
                    </button>
                  </div>

                </div>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* Real-time Save visual indicator toast */}
      {saveFeedback && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-slate-800 text-white rounded-2xl p-4 shadow-2xl flex items-center space-x-3 animate-in fade-in slide-in-from-bottom-5 duration-300">
          <CheckCircle className="w-5 h-5 text-emerald-500" />
          <span className="text-xs font-bold text-slate-100">설정 내용이 실시간 사이트에 정상 반영되었습니다!</span>
        </div>
      )}
    </section>
  );
}
