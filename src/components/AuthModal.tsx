import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, User, Building2, Phone, ArrowRight, ShieldCheck, CheckCircle } from 'lucide-react';
import { SiteConfig } from '../types';
import { supabase } from '../lib/supabase';

interface AuthModalProps {
  config: SiteConfig;
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: any) => void;
}

export default function AuthModal({ config, isOpen, onClose, onLoginSuccess }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  
  // Login fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Register fields
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [regCompany, setRegCompany] = useState('');
  const [regPhone, setRegPhone] = useState('');

  // Status indicators
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!loginEmail || !loginPassword) {
      setErrorMsg('이메일과 비밀번호를 모두 입력해 주세요.');
      return;
    }

    setIsLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: loginEmail,
        password: loginPassword,
      });

      if (error) {
        let msg = error.message;
        if (error.message === 'Invalid login credentials') {
          msg = '이메일 또는 비밀번호가 잘못되었습니다. 혹은 이메일 인증 메일을 확인했는지 체크해주세요.';
        } else if (error.message === 'Email not confirmed') {
          msg = '이메일 주소 인증이 아직 완료되지 않았습니다. 발송된 이메일 수신함을 확인해주세요.';
        }
        setErrorMsg(msg);
        setIsLoading(false);
        return;
      }

      const user = data.user;
      if (user) {
        const metadata = user.user_metadata || {};
        const loggedUser = {
          email: user.email || loginEmail,
          name: metadata.name || '사용자',
          company: metadata.company || '미지정',
          phone: metadata.phone || '',
        };

        setSuccessMsg(`${loggedUser.name}님, 성공적으로 로그인되었습니다!`);
        
        setTimeout(() => {
          onLoginSuccess(loggedUser);
          onClose();
          // Reset
          setLoginEmail('');
          setLoginPassword('');
          setSuccessMsg('');
          setIsLoading(false);
        }, 1200);
      }
    } catch (err: any) {
      setErrorMsg(err.message || '로그인 중 오류가 발생했습니다.');
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!regEmail || !regPassword || !regConfirmPassword || !regName || !regCompany || !regPhone) {
      setErrorMsg('모든 필드를 빠짐없이 입력해 주세요.');
      return;
    }

    if (!regEmail.includes('@')) {
      setErrorMsg('올바른 이메일 형식을 입력해 주세요.');
      return;
    }

    if (regPassword.length < 6) {
      setErrorMsg('비밀번호는 최소 6자 이상이어야 합니다. (Supabase 기본 정책)');
      return;
    }

    if (regPassword !== regConfirmPassword) {
      setErrorMsg('비밀번호와 비밀번호 확인이 일치하지 않습니다.');
      return;
    }

    setIsLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email: regEmail,
        password: regPassword,
        options: {
          data: {
            name: regName,
            company: regCompany,
            phone: regPhone,
          }
        }
      });

      if (error) {
        let msg = error.message;
        if (error.message.includes('already registered')) {
          msg = '이미 가입된 이메일 주소입니다.';
        }
        setErrorMsg(msg);
        setIsLoading(false);
        return;
      }

      // Since email verification is active
      setSuccessMsg('회원가입 요청이 성공했습니다! 가입하신 이메일 주소로 인증 링크가 발송되었습니다. 인증 메일의 링크를 눌러 회원가입을 완료해 주십시오.');
      
      setTimeout(() => {
        setIsLogin(true);
        // Copy over register email for convenient login
        setLoginEmail(regEmail);
        setLoginPassword('');
        // Reset register fields
        setRegEmail('');
        setRegPassword('');
        setRegConfirmPassword('');
        setRegName('');
        setRegCompany('');
        setRegPhone('');
        setSuccessMsg('');
        setIsLoading(false);
      }, 4000);

    } catch (err: any) {
      setErrorMsg(err.message || '회원가입 중 오류가 발생했습니다.');
      setIsLoading(false);
    }
  };

  const fillDemoAccount = () => {
    setLoginEmail('user@itcon.kr');
    setLoginPassword('1234');
    setErrorMsg('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative bg-white w-full max-w-[460px] rounded-2xl border border-slate-100 shadow-xl overflow-hidden z-10 flex flex-col"
          >
            {/* Top Brand Stripe */}
            <div className="h-1.5 w-full" style={{ backgroundColor: config.primaryColor }} />

            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100">
              <div className="flex flex-col">
                <span 
                  className="font-sans font-black text-sm tracking-[0.1em] uppercase"
                  style={{ color: config.primaryColor }}
                >
                  {isLogin ? 'LOG IN' : 'SIGN UP'}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  {isLogin ? 'IT CON 비즈니스 포털 로그인' : 'IT CON 신규 비즈니스 계정 등록'}
                </span>
              </div>
              <button 
                id="auth-modal-close"
                onClick={onClose}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto max-h-[80vh]">
              {/* Alert Message Blocks */}
              {errorMsg && (
                <div id="auth-error-block" className="mb-4 p-3.5 bg-red-50 text-red-600 rounded-xl border border-red-100 text-xs font-semibold flex items-start gap-2 animate-shake">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-1.5 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}
              {successMsg && (
                <div id="auth-success-block" className="mb-4 p-3.5 bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-100 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              {isLogin ? (
                /* LOGIN FORM */
                <form id="auth-login-form" onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">이메일 주소</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input 
                        id="login-email-input"
                        type="email" 
                        value={loginEmail}
                        disabled={isLoading}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="example@itcon.kr"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-150 focus:border-slate-300 focus:outline-none text-sm transition-all bg-slate-50/50 disabled:opacity-60 disabled:cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">비밀번호</label>
                      <span className="text-[10px] text-slate-400 font-medium hover:underline cursor-pointer">비밀번호 찾기</span>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input 
                        id="login-password-input"
                        type="password" 
                        value={loginPassword}
                        disabled={isLoading}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="••••"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-150 focus:border-slate-300 focus:outline-none text-sm transition-all bg-slate-50/50 disabled:opacity-60 disabled:cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <button
                    id="login-submit-button"
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 rounded-xl text-white font-bold text-xs transition-all flex items-center justify-center space-x-1 cursor-pointer shadow-xs disabled:opacity-75 disabled:cursor-not-allowed"
                    style={{ backgroundColor: config.primaryColor }}
                  >
                    {isLoading ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin mr-1" />
                        <span>로그인 중...</span>
                      </>
                    ) : (
                      <>
                        <span>로그인</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>

                  {/* Demo Account shortcut for easy testing */}
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                    <div className="flex flex-col text-left">
                      <span className="text-[10px] font-bold text-slate-400">DEMO ACCOUNT</span>
                      <span className="text-xs font-semibold text-slate-600">user@itcon.kr (비밀번호: 1234)</span>
                    </div>
                    <button
                      id="demo-fill-btn"
                      type="button"
                      disabled={isLoading}
                      onClick={fillDemoAccount}
                      className="text-[10px] px-2.5 py-1 bg-white hover:bg-slate-100 text-slate-500 font-bold border border-slate-200 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                    >
                      자동 입력
                    </button>
                  </div>
                </form>
              ) : (
                /* REGISTER FORM */
                <form id="auth-register-form" onSubmit={handleRegister} className="space-y-3.5">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">이메일 주소 (ID)</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input 
                        id="reg-email-input"
                        type="email" 
                        value={regEmail}
                        disabled={isLoading}
                        onChange={(e) => setRegEmail(e.target.value)}
                        placeholder="yourname@company.com"
                        className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-150 focus:border-slate-300 focus:outline-none text-sm transition-all bg-slate-50/50 disabled:opacity-60 disabled:cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">비밀번호</label>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                          id="reg-password-input"
                          type="password" 
                          value={regPassword}
                          disabled={isLoading}
                          onChange={(e) => setRegPassword(e.target.value)}
                          placeholder="최소 6자"
                          className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-150 focus:border-slate-300 focus:outline-none text-sm transition-all bg-slate-50/50 disabled:opacity-60 disabled:cursor-not-allowed"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">비밀번호 확인</label>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                          id="reg-confirm-password-input"
                          type="password" 
                          value={regConfirmPassword}
                          disabled={isLoading}
                          onChange={(e) => setRegConfirmPassword(e.target.value)}
                          placeholder="다시 입력"
                          className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-150 focus:border-slate-300 focus:outline-none text-sm transition-all bg-slate-50/50 disabled:opacity-60 disabled:cursor-not-allowed"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">담당자명</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input 
                        id="reg-name-input"
                        type="text" 
                        value={regName}
                        disabled={isLoading}
                        onChange={(e) => setRegName(e.target.value)}
                        placeholder="담당 대표자 성함"
                        className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-150 focus:border-slate-300 focus:outline-none text-sm transition-all bg-slate-50/50 disabled:opacity-60 disabled:cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">회사명</label>
                      <div className="relative">
                        <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                          id="reg-company-input"
                          type="text" 
                          value={regCompany}
                          disabled={isLoading}
                          onChange={(e) => setRegCompany(e.target.value)}
                          placeholder="소속 회사 상호"
                          className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-150 focus:border-slate-300 focus:outline-none text-sm transition-all bg-slate-50/50 disabled:opacity-60 disabled:cursor-not-allowed"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">연락처</label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                          id="reg-phone-input"
                          type="text" 
                          value={regPhone}
                          disabled={isLoading}
                          onChange={(e) => setRegPhone(e.target.value)}
                          placeholder="010-0000-0000"
                          className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-150 focus:border-slate-300 focus:outline-none text-sm transition-all bg-slate-50/50 disabled:opacity-60 disabled:cursor-not-allowed"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    id="register-submit-button"
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 rounded-xl text-white font-bold text-xs transition-all flex items-center justify-center space-x-1 cursor-pointer shadow-xs mt-2 disabled:opacity-75 disabled:cursor-not-allowed"
                    style={{ backgroundColor: config.primaryColor }}
                  >
                    {isLoading ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin mr-1" />
                        <span>계정 등록 중...</span>
                      </>
                    ) : (
                      <>
                        <span>새 계정 만들기</span>
                        <ShieldCheck className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* Toggle Login/Signup modes */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-center gap-2 text-xs">
                <span className="text-slate-400">
                  {isLogin ? '처음 방문하셨나요?' : '이미 계정이 있으신가요?'}
                </span>
                <button
                  id="auth-toggle-mode"
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setErrorMsg('');
                    setSuccessMsg('');
                  }}
                  className="font-bold underline cursor-pointer"
                  style={{ color: config.primaryColor }}
                >
                  {isLogin ? '회원가입 하기' : '로그인 하기'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
