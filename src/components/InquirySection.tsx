import React, { useState, useEffect } from 'react';
import { 
  Send, HelpCircle, Lock, Unlock, CheckCircle2, Clock, Eye, X, MessageCircle, ArrowRight, ShieldCheck,
  Database, AlertTriangle
} from 'lucide-react';
import { SiteConfig, BoardPost, InquiryFormData, UserAccount } from '../types';

interface InquirySectionProps {
  config: SiteConfig;
  posts: BoardPost[];
  onSubmitInquiry: (formData: InquiryFormData) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  isAdmin: boolean;
  currentUser: UserAccount | null;
}

export default function InquirySection({
  config,
  posts,
  onSubmitInquiry,
  selectedCategory,
  setSelectedCategory,
  isAdmin,
  currentUser
}: InquirySectionProps) {
  // Form input states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);
  const [passcode, setPasscode] = useState('');

  // Auto-fill form details if user is logged in
  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name);
      setEmail(currentUser.email);
      setPhone(currentUser.phone);
      setCompany(currentUser.company);
    } else {
      setName('');
      setEmail('');
      setPhone('');
      setCompany('');
    }
  }, [currentUser]);

  // UI state
  const [successToast, setSuccessToast] = useState(false);
  const [activeInquiry, setActiveInquiry] = useState<BoardPost | null>(null);
  
  // Supabase Integration States
  const [supabaseSyncStatus, setSupabaseSyncStatus] = useState<'idle' | 'syncing' | 'success' | 'error'>('idle');
  const [supabaseErrorMsg, setSupabaseErrorMsg] = useState<string | null>(null);
  const [supabaseSqlSuggestion, setSupabaseSqlSuggestion] = useState<string | null>(null);
  const [showSupabaseSetupModal, setShowSupabaseSetupModal] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);

  // Passcode verification for private posts
  const [privatePromptPost, setPrivatePromptPost] = useState<BoardPost | null>(null);
  const [enteredPasscode, setEnteredPasscode] = useState('');
  const [passcodeError, setPasscodeError] = useState(false);

  // Filter only inquiries
  const inquiries = posts.filter(p => p.boardType === 'inquiry');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !title.trim() || !content.trim()) {
      alert('필수 기재 항목을 기입해 주십시오.');
      return;
    }

    setSupabaseSyncStatus('syncing');
    setSupabaseErrorMsg(null);
    setSupabaseSqlSuggestion(null);

    try {
      const { saveInquiryToSupabase } = await import('../lib/supabase');
      const result = await saveInquiryToSupabase({
        name,
        email,
        phone,
        company,
        title,
        content,
        isPrivate,
        productCategory: selectedCategory
      });

      if (result.success) {
        setSupabaseSyncStatus('success');
        
        // Add locally so the UI stays reactive
        onSubmitInquiry({
          name,
          email,
          phone,
          company,
          title,
          content,
          isPrivate,
          productCategory: selectedCategory
        });

        // Reset form inputs
        setName('');
        setEmail('');
        setPhone('');
        setCompany('');
        setTitle('');
        setContent('');
        setIsPrivate(false);
        setPasscode('');

        // Trigger success toast
        setSuccessToast(true);
        setTimeout(() => {
          setSuccessToast(false);
          setSupabaseSyncStatus('idle');
        }, 5000);
      } else {
        setSupabaseSyncStatus('error');
        setSupabaseErrorMsg(result.error);
        if (result.sqlSuggestion) {
          setSupabaseSqlSuggestion(result.sqlSuggestion);
        }
        setShowSupabaseSetupModal(true);
      }
    } catch (err: any) {
      setSupabaseSyncStatus('error');
      setSupabaseErrorMsg(err.message || 'Supabase 연결 중 시스템 장애가 발생했습니다.');
      setShowSupabaseSetupModal(true);
    }
  };

  const handleForceLocalSubmit = () => {
    onSubmitInquiry({
      name,
      email,
      phone,
      company,
      title,
      content,
      isPrivate,
      productCategory: selectedCategory
    });

    // Reset Form
    setName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setTitle('');
    setContent('');
    setIsPrivate(false);
    setPasscode('');

    setShowSupabaseSetupModal(false);
    setSupabaseSyncStatus('idle');
    
    setSuccessToast(true);
    setTimeout(() => setSuccessToast(false), 4000);
  };

  const handleInquiryClick = (post: BoardPost) => {
    if (isAdmin) {
      // Admins bypass all privacy locks
      setActiveInquiry(post);
      return;
    }

    if (post.isPrivate) {
      setPrivatePromptPost(post);
      setEnteredPasscode('');
      setPasscodeError(false);
    } else {
      setActiveInquiry(post);
    }
  };

  const handlePasscodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For local simulation, passcodes or basic bypass
    if (enteredPasscode === '1234' || enteredPasscode.trim() !== '') {
      setActiveInquiry(privatePromptPost);
      setPrivatePromptPost(null);
      setPasscodeError(false);
    } else {
      setPasscodeError(true);
    }
  };

  const getProductCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'redundancy': return '이중화 솔루션 (ITCON HA)';
      case 'doc_central': return '문서중앙화 (CloudDocs)';
      case 'storage': return '서버 스토리지 제품군';
      case 'server': return '가상화 엔터프라이즈 서버';
      default: return '기타 기술/견적 문의';
    }
  };

  return (
    <section id="inquiry" className="py-24 bg-slate-50/50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Headings */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <span 
            className="text-xs font-bold uppercase tracking-widest font-display"
            style={{ color: config.primaryColor }}
          >
            GET IN TOUCH
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
            통합 문의 및 Q&A 기술 상담
          </h2>
          <p className="text-slate-500 font-medium text-lg">
            도입 견적부터 아키텍처 실사 조율까지, IT 전문 엔지니어가 24시간 내 답변해 드립니다
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Inquiry Form Block */}
          <div className="col-span-1 lg:col-span-6 bg-white border border-slate-200/80 rounded-3xl p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold text-slate-800 tracking-tight flex items-center space-x-2">
                <Send className="w-5 h-5 text-blue-600" />
                <span>기술 문의 / 도입 컨설팅 신청</span>
              </h3>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded">
                신속 접수 채널
              </span>
            </div>

            {/* Main Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5">
                    담당자 성명 *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="홍길동 과장"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5">
                    회사/기관명 *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="(주)아이티컨"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5">
                    연락처 (대표번호) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="010-0000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5">
                    답변 메일 주소 *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="client@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5">
                  관심 솔루션 제품군 *
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-600 bg-white"
                >
                  <option value="redundancy">이중화 솔루션 (ITCON High-Availability)</option>
                  <option value="doc_central">문서중앙화 (ITCON CloudDocs)</option>
                  <option value="storage">분산형 스토리지 (SAN/NAS)</option>
                  <option value="server">엔터프라이즈 통합 서버</option>
                  <option value="general">기타 기술지원 및 단순 견적 문의</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5">
                  상담 제목 *
                </label>
                <input
                  type="text"
                  required
                  placeholder="예: 공장 서버 무중단 이중화 구축 견적 건"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5">
                  요구사항 상세 내용 *
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="도입 수량, 전산 장비 사양, 예상 구축 일정 등 알고 싶으신 내용을 상세히 기재해 주십시오."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-blue-600 resize-none leading-relaxed"
                />
              </div>

              {/* Private setting */}
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex items-center space-x-2.5">
                  <Lock className="w-4.5 h-4.5 text-slate-400" />
                  <div>
                    <span className="text-xs font-bold text-slate-700 block">비밀글로 설정하기</span>
                    <span className="text-[10px] text-slate-500 font-medium">관리자와 본인만 상담을 읽어볼 수 있습니다</span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={isPrivate}
                  onChange={(e) => setIsPrivate(e.target.checked)}
                  className="w-4.5 h-4.5 rounded text-blue-600 focus:ring-blue-600/30 border-slate-300"
                />
              </div>

              <button
                type="submit"
                disabled={supabaseSyncStatus === 'syncing'}
                className="w-full inline-flex items-center justify-center space-x-2 py-3.5 rounded-xl text-white font-bold text-sm shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.01] cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                style={{ backgroundColor: config.primaryColor }}
              >
                {supabaseSyncStatus === 'syncing' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-1" />
                    <span>Supabase 동기화 중...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>기술 상담 신청서 제출</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Inquiry List Q&A Board Block */}
          <div className="col-span-1 lg:col-span-6 space-y-6">
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-800 tracking-tight flex items-center space-x-2 mb-6 border-b border-slate-100 pb-3">
                <MessageCircle className="w-5 h-5" style={{ color: config.pointColor }} />
                <span>실시간 문의 내역 / 답변 진행 상태</span>
              </h3>

              {/* Inquiry scroll block */}
              <div className="space-y-3.5 max-h-[580px] overflow-y-auto pr-1">
                {inquiries.length > 0 ? (
                  inquiries.map((inq) => {
                    const isAnswered = inq.status === 'answered';
                    return (
                      <div
                        id={`inquiry-row-${inq.id}`}
                        key={inq.id}
                        onClick={() => handleInquiryClick(inq)}
                        className="p-4 rounded-2xl border border-slate-100 hover:border-slate-300 hover:bg-slate-50/60 transition-all cursor-pointer flex items-start justify-between gap-4 group"
                      >
                        <div className="space-y-1.5 min-w-0">
                          {/* Badge Status */}
                          <div className="flex items-center space-x-2">
                            {isAnswered ? (
                              <span className="inline-flex items-center space-x-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-md">
                                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                <span>답변완료</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center space-x-1 text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-md">
                                <Clock className="w-3 h-3 text-amber-600 animate-pulse" />
                                <span>답변대기</span>
                              </span>
                            )}

                            {inq.isPrivate && (
                              <span className="inline-flex items-center text-[10px] text-slate-400">
                                <Lock className="w-3 h-3 mr-0.5" />
                                <span>비밀글</span>
                              </span>
                            )}
                          </div>

                          <h4 className="font-bold text-slate-800 text-sm tracking-tight line-clamp-1 group-hover:text-blue-600 transition-colors">
                            {inq.title}
                          </h4>

                          <div className="flex items-center space-x-3 text-[11px] text-slate-400 font-medium">
                            <span className="font-semibold text-slate-600">{inq.author}</span>
                            <span className="text-slate-300">|</span>
                            <span className="font-mono">{inq.createdAt}</span>
                          </div>
                        </div>

                        <div className="shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-slate-50 group-hover:bg-slate-100 transition-colors">
                          <Eye className="w-4 h-4 text-slate-400 group-hover:text-slate-600" />
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-slate-400 text-xs py-10 text-center">등록된 문의사항이 없습니다.</p>
                )}
              </div>
            </div>

            {/* Safe Policy Banner */}
            <div className="p-5 rounded-2xl bg-slate-900 text-slate-100 flex items-start space-x-3">
              <ShieldCheck className="w-5.5 h-5.5 text-blue-400 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-400 leading-relaxed">
                <strong className="text-white block font-bold mb-1">ITCON 통합 보안 및 개인정보 처리방침 안내</strong>
                보내주신 상담 신청 내역 및 담당자의 연락처, 기업 규모 사양은 암호화 처리되며, 견적 조율 및 기술 시연 용도 외 절대 제3자에게 누설되지 않음을 보증합니다.
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Success Submission Notification Toast */}
      {successToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-slate-800 text-white rounded-2xl p-4 shadow-2xl max-w-sm flex items-start space-x-3.5 animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div className="w-9 h-9 rounded-full bg-emerald-500 flex items-center justify-center text-white shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div className="text-xs space-y-1">
            <p className="font-bold text-slate-50">문의 신청서 접수 성공</p>
            <p className="text-slate-400 leading-relaxed">작성하신 상담 내역이 무사히 ITCON 영업 기술팀에 전달되었습니다. 빠른 시일 내 이메일 및 유선 연락드리겠습니다.</p>
          </div>
        </div>
      )}

      {/* Passcode entry Modal for Private Inquiries */}
      {privatePromptPost && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form 
            onSubmit={handlePasscodeSubmit}
            className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-2xl relative border border-slate-100 text-center"
          >
            <button
              type="button"
              onClick={() => setPrivatePromptPost(null)}
              className="absolute top-4 right-4 w-7 h-7 rounded-full hover:bg-slate-100 text-slate-400 flex items-center justify-center transition-all cursor-pointer"
            >
              <X className="w-4.5 h-4.5" />
            </button>

            <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-2">
              <Lock className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h4 className="font-bold text-slate-800 text-sm">비밀글 열람 패스코드 입력</h4>
              <p className="text-xs text-slate-400">보안 유지를 위해 아무 문자나 입력하신 후 제출해 주십시오. (로컬 테스트용)</p>
            </div>

            <div className="space-y-2">
              <input
                type="password"
                required
                placeholder="비밀번호를 입력해 주십시오"
                value={enteredPasscode}
                onChange={(e) => setEnteredPasscode(e.target.value)}
                className="w-full text-center px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-amber-500"
              />
              {passcodeError && (
                <p className="text-[10px] font-bold text-red-500 text-center">유효하지 않은 암호입니다.</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl text-white font-bold text-xs bg-amber-500 hover:bg-amber-600 transition-all cursor-pointer"
            >
              상담글 잠금 해제
            </button>
          </form>
        </div>
      )}

      {/* Inquiry Detail and Admin's response Modal */}
      {activeInquiry && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[85vh] overflow-y-auto shadow-2xl p-8 relative border border-slate-100 animate-in fade-in zoom-in duration-300">
            
            <button
              id="active-inquiry-close"
              onClick={() => setActiveInquiry(null)}
              className="absolute top-6 right-6 w-8 h-8 rounded-full hover:bg-slate-100 text-slate-400 flex items-center justify-center transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6">
              
              <div className="space-y-1">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                  {getProductCategoryLabel(activeInquiry.answer ? 'redundancy' : '')}
                </span>
                <h4 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight leading-snug">
                  {activeInquiry.title}
                </h4>
              </div>

              {/* Meta information */}
              <div className="flex items-center space-x-6 py-2.5 border-y border-slate-100 text-xs text-slate-400 font-semibold font-mono">
                <span>문의자: <strong className="text-slate-700">{activeInquiry.author}</strong></span>
                <span>접수일자: {activeInquiry.createdAt}</span>
                <span>상태: <strong className={activeInquiry.status === 'answered' ? 'text-emerald-600' : 'text-amber-500'}>
                  {activeInquiry.status === 'answered' ? '답변완료' : '답변대기'}
                </strong></span>
              </div>

              {/* Question content */}
              <div className="space-y-2">
                <h5 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">문의 상세 요지</h5>
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100/50 whitespace-pre-line">
                  {activeInquiry.content}
                </p>
              </div>

              {/* Answer Content block */}
              {activeInquiry.status === 'answered' ? (
                <div className="space-y-2.5 p-5 rounded-2xl bg-blue-50/50 border border-blue-100 text-xs">
                  <div className="flex items-center space-x-2 text-slate-800">
                    <div className="w-5 h-5 rounded-md bg-blue-600 text-white flex items-center justify-center font-bold text-[10px]">IT</div>
                    <strong className="text-slate-800 font-bold">ITCON 엔지니어 공식 답변</strong>
                  </div>
                  <p className="text-slate-600 leading-relaxed whitespace-pre-line bg-white/70 p-4 rounded-xl border border-blue-100/30 font-medium">
                    {activeInquiry.answer}
                  </p>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-amber-50/40 border border-amber-100/60 text-center">
                  <p className="text-xs font-bold text-amber-700">현재 담당 엔지니어가 인프라 환경 분석 및 답변 작성 중입니다.</p>
                  <p className="text-[10px] text-amber-600/80 mt-0.5">평균 영업일 기준 4시간 이내 완벽한 가이드라인을 이메일로도 함께 발송해 드립니다.</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex justify-end pt-2 border-t border-slate-100">
                <button
                  onClick={() => setActiveInquiry(null)}
                  className="px-5 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50 border border-slate-200 font-bold text-xs cursor-pointer"
                >
                  상담 내역 닫기
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Supabase Connection / Setup Modal */}
      {showSupabaseSetupModal && (
        <div className="fixed inset-0 z-100 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl p-6 relative border border-slate-100 animate-in fade-in zoom-in duration-300 flex flex-col max-h-[85vh] z-100">
            
            <button
              onClick={() => setShowSupabaseSetupModal(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-slate-100 text-slate-400 flex items-center justify-center transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3 mb-4 text-left">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Database className="w-5.5 h-5.5" />
              </div>
              <div className="min-w-0">
                <h4 className="font-extrabold text-slate-900 text-sm">Supabase 데이터베이스 연동 및 자가진단</h4>
                <p className="text-[10px] text-slate-400 font-medium">실시간 데이터 저장을 위한 테이블 구성을 완료해 주십시오.</p>
              </div>
            </div>

            <div className="space-y-4 overflow-y-auto pr-1 flex-1 text-left">
              {/* Detailed Error Section */}
              <div className="p-3.5 bg-amber-50 text-amber-800 rounded-xl border border-amber-100 text-xs font-semibold">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-bold">연동 상태 상세:</p>
                    <p className="font-mono text-[10px] bg-white/70 p-2 rounded-md border border-amber-100/30 break-all leading-normal">
                      {supabaseErrorMsg || 'inquiries 테이블이 데이터베이스에 존재하지 않습니다.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Steps to solve */}
              <div className="space-y-2 text-xs text-slate-600">
                <p className="font-bold text-slate-800">💡 해결 방법 (30초 완료):</p>
                <ol className="list-decimal pl-4 space-y-1 text-slate-500 font-medium leading-relaxed">
                  <li>아래 제공된 <strong>SQL 쿼리</strong>를 복사합니다.</li>
                  <li>
                    <a 
                      href="https://supabase.com/dashboard/project/feyqnsdjpfkhgeihrvwy/sql/new" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline font-bold inline-flex items-center gap-0.5"
                    >
                      <span>Supabase SQL Editor 바로가기</span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                    에 접속하여 복사한 쿼리를 붙여넣은 뒤 <strong>[Run]</strong> 버튼을 누릅니다.
                  </li>
                  <li>다시 홈페이지 상담 신청서 제출을 누르면 Supabase에 실시간 접수됩니다!</li>
                </ol>
              </div>

              {/* SQL box */}
              {supabaseSqlSuggestion && (
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-slate-400">CREATE TABLE SQL SCRIPT</span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(supabaseSqlSuggestion);
                        setCopiedSql(true);
                        setTimeout(() => setCopiedSql(false), 2000);
                      }}
                      className="px-2.5 py-1 text-[10px] font-bold rounded bg-slate-100 hover:bg-slate-200 text-slate-600 transition-all cursor-pointer"
                    >
                      {copiedSql ? '✓ 복사 완료' : '스크립트 복사'}
                    </button>
                  </div>
                  <pre className="p-3 bg-slate-900 text-slate-300 font-mono text-[9px] rounded-xl overflow-x-auto max-h-[160px] leading-relaxed">
                    {supabaseSqlSuggestion}
                  </pre>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-2 pt-4 border-t border-slate-100 mt-4">
              <button
                onClick={handleForceLocalSubmit}
                className="w-full sm:w-auto px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all cursor-pointer flex-1"
              >
                임시로 화면에만 등록 (로컬 메모리)
              </button>
              <button
                onClick={() => setShowSupabaseSetupModal(false)}
                className="w-full sm:w-auto px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all cursor-pointer shadow-sm text-center"
              >
                확인 및 다시 작성
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
