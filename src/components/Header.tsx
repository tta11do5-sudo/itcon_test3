import React, { useState, useEffect } from 'react';
import { Menu, X, ShieldAlert, MonitorCheck, Settings, LogIn, LogOut, User } from 'lucide-react';
import { SiteConfig, UserAccount } from '../types';

interface HeaderProps {
  config: SiteConfig;
  activeSection: string;
  setActiveSection: (section: string) => void;
  isAdmin: boolean;
  setIsAdmin: (isAdmin: boolean) => void;
  currentUser: UserAccount | null;
  onLogout: () => void;
  onOpenAuth: () => void;
}

export default function Header({
  config,
  activeSection,
  setActiveSection,
  isAdmin,
  setIsAdmin,
  currentUser,
  onLogout,
  onOpenAuth
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: '홈' },
    { id: 'about', label: '회사소개' },
    { id: 'products', label: '제품소개' },
    { id: 'boards', label: '게시판' },
    { id: 'inquiry', label: '문의하기' }
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="site-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-100 py-3 shadow-xs'
          : 'bg-white/60 backdrop-blur-xs py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex flex-col items-start cursor-pointer group transition-all duration-300 hover:opacity-90"
          >
            <span 
              className="font-sans font-black text-xl sm:text-2xl tracking-[0.12em] uppercase leading-tight"
              style={{ color: config.primaryColor || '#2F3D8F' }}
            >
              IT CON
            </span>
            <span className="text-[7.5px] sm:text-[8px] font-sans font-medium text-slate-400 tracking-[0.02em] leading-none">
              Information Technology Convergence
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  id={`nav-item-${item.id}`}
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1.5 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'border-b-2'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                  style={{
                    color: isActive ? config.primaryColor : undefined,
                    borderBottomColor: isActive ? config.primaryColor : 'transparent',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop User Authentication and Admin Control */}
          <div className="hidden md:flex items-center gap-3">
            {currentUser ? (
              <div className="flex items-center gap-2">
                {/* Logged in User Tag */}
                <div id="logged-in-user-tag" className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-full text-[11px] font-bold text-slate-600">
                  <div className="w-4 h-4 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-black text-slate-500">
                    {currentUser.name.charAt(0)}
                  </div>
                  <span>{currentUser.name} 님 ({currentUser.company})</span>
                </div>
                {/* Logout Button */}
                <button
                  id="user-logout-btn"
                  onClick={onLogout}
                  className="p-1.5 rounded-full border border-slate-100 bg-white hover:bg-red-50 hover:border-red-100 text-slate-400 hover:text-red-500 transition-all cursor-pointer shadow-xs"
                  title="로그아웃"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              /* Login trigger button */
              <button
                id="user-login-trigger"
                onClick={onOpenAuth}
                className="flex items-center space-x-1 px-3.5 py-1.5 rounded-full bg-white hover:bg-slate-50 text-xs font-bold text-slate-600 border border-slate-150 transition-all cursor-pointer shadow-xs"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>로그인 / 회원가입</span>
              </button>
            )}

            {/* Admin Control Trigger */}
            <button
              id="admin-mode-toggle"
              onClick={() => setIsAdmin(!isAdmin)}
              className={`flex items-center space-x-1.5 px-4 py-2 rounded-full text-xs font-bold border transition-all duration-300 cursor-pointer shadow-xs ${
                isAdmin
                  ? 'bg-amber-50 text-amber-700 border-amber-100 hover:bg-amber-100/80'
                  : 'bg-slate-50 text-slate-600 border-slate-100 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {isAdmin ? (
                <>
                  <Settings className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
                  <span>관리자 모드 활성</span>
                </>
              ) : (
                <>
                  <MonitorCheck className="w-3.5 h-3.5" />
                  <span>관리자 페이지</span>
                </>
              )}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden space-x-2">
            <button
              id="admin-mode-toggle-mobile"
              onClick={() => setIsAdmin(!isAdmin)}
              className={`p-2 rounded-lg border transition-all ${
                isAdmin 
                  ? 'bg-amber-50 border-amber-200 text-amber-600' 
                  : 'bg-gray-50 border-gray-200 text-gray-500'
              }`}
              title="관리자 설정"
            >
              <Settings className="w-5 h-5" />
            </button>
            <button
              id="mobile-menu-trigger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-50 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div id="mobile-navigation" className="md:hidden bg-white/95 backdrop-blur-md border-b border-gray-100 px-4 pt-2 pb-4 space-y-1 shadow-lg">
          {/* Mobile User Profile or Auth triggers */}
          <div className="px-2 py-3 border-b border-slate-100 flex items-center justify-between mb-2">
            {currentUser ? (
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-black text-slate-600">
                    {currentUser.name.charAt(0)}
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-sm font-bold text-slate-800 leading-tight">{currentUser.name} 님</span>
                    <span className="text-[10px] text-slate-400 font-semibold leading-none mt-0.5">{currentUser.company}</span>
                  </div>
                </div>
                <button
                  id="mobile-user-logout"
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="px-2.5 py-1.5 rounded-lg border border-red-100 bg-red-50 text-red-600 text-xs font-bold flex items-center space-x-1 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>로그아웃</span>
                </button>
              </div>
            ) : (
              <button
                id="mobile-user-login-trigger"
                onClick={() => {
                  onOpenAuth();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2 px-4 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-150 flex items-center justify-center space-x-1.5 cursor-pointer shadow-xs"
              >
                <LogIn className="w-4 h-4" />
                <span>비즈니스 로그인 / 회원가입</span>
              </button>
            )}
          </div>

          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                id={`mobile-nav-item-${item.id}`}
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="block w-full text-left px-4 py-3 rounded-lg text-base font-semibold transition-all duration-200"
                style={{
                  backgroundColor: isActive ? `${config.primaryColor}15` : 'transparent',
                  color: isActive ? config.primaryColor : '#4b5563'
                }}
              >
                {item.label}
              </button>
            );
          })}
          
          <div className="pt-2 border-t border-gray-100">
            <button
              id="mobile-admin-panel-btn"
              onClick={() => {
                setIsAdmin(!isAdmin);
                setMobileMenuOpen(false);
              }}
              className={`flex items-center justify-center space-x-2 w-full py-3 px-4 rounded-lg text-sm font-semibold transition-all duration-200 ${
                isAdmin
                  ? 'bg-amber-500 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>{isAdmin ? '관리자 모드 종료' : '실시간 관리자 대시보드 진입'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
