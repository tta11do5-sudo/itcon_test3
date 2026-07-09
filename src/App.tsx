import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ProductsSection from './components/ProductsSection';
import BoardSection from './components/BoardSection';
import InquirySection from './components/InquirySection';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';
import AuthModal from './components/AuthModal';

import { SiteConfig, CompanyHistory, BoardPost, InquiryFormData, UserAccount } from './types';
import { defaultSiteConfig, defaultCompanyHistories, defaultProducts, defaultBoardPosts } from './data';

export default function App() {
  // 1. Core States with local persistence
  const [config, setConfig] = useState<SiteConfig>(() => {
    const saved = localStorage.getItem('itcon_site_config');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.logoText === 'ITCON' || parsed.primaryColor === '#0A58CA') {
        parsed.logoText = 'IT CON';
        parsed.primaryColor = '#2F3D8F';
        localStorage.setItem('itcon_site_config', JSON.stringify(parsed));
      }
      return parsed;
    }
    return defaultSiteConfig;
  });

  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    const saved = localStorage.getItem('itcon_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);

  const [histories, setHistories] = useState<CompanyHistory[]>(() => {
    const saved = localStorage.getItem('itcon_company_histories');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.some((item: any) => item.year === '2026')) {
          localStorage.setItem('itcon_company_histories', JSON.stringify(defaultCompanyHistories));
          return defaultCompanyHistories;
        }
        return parsed;
      } catch (e) {
        return defaultCompanyHistories;
      }
    }
    return defaultCompanyHistories;
  });

  const [posts, setPosts] = useState<BoardPost[]>(() => {
    const saved = localStorage.getItem('itcon_board_posts');
    return saved ? JSON.parse(saved) : defaultBoardPosts;
  });

  const [socialLinks, setSocialLinks] = useState(() => {
    const saved = localStorage.getItem('itcon_social_links');
    return saved ? JSON.parse(saved) : {
      kakaotalk: 'https://pf.kakao.com',
      facebook: 'https://facebook.com',
      linkedin: 'https://linkedin.com',
      youtube: 'https://youtube.com'
    };
  });

  // UI Navigation / State controllers
  const [activeSection, setActiveSection] = useState('home');
  const [isAdmin, setIsAdmin] = useState(false);
  const [selectedProductForInquiry, setSelectedProductForInquiry] = useState('redundancy');

  // 2. Synchronize configuration to document properties (such as title tag for SEO)
  useEffect(() => {
    document.title = config.seoTitle || 'ITCON | 서버 스토리지 및 이중화 솔루션';
    
    // Update dynamically meta description / keywords if possible
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', config.seoDescription);

    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', config.seoKeywords);
  }, [config.seoTitle, config.seoDescription, config.seoKeywords]);

  // 3. Save states on modification
  useEffect(() => {
    localStorage.setItem('itcon_site_config', JSON.stringify(config));
  }, [config]);

  useEffect(() => {
    localStorage.setItem('itcon_company_histories', JSON.stringify(histories));
  }, [histories]);

  useEffect(() => {
    localStorage.setItem('itcon_board_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('itcon_social_links', JSON.stringify(socialLinks));
  }, [socialLinks]);

  // 4. State handlers passed down
  const handleLoginSuccess = (user: UserAccount) => {
    setCurrentUser(user);
    localStorage.setItem('itcon_current_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('itcon_current_user');
  };

  const handleUpdateConfig = (newConfig: SiteConfig) => {
    setConfig(newConfig);
  };

  const handleUpdateHistories = (newHistories: CompanyHistory[]) => {
    setHistories(newHistories);
  };

  const handleUpdateSocialLinks = (newLinks: any) => {
    setSocialLinks(newLinks);
  };

  const handleAddPost = (newPost: Omit<BoardPost, 'id' | 'createdAt'>) => {
    const post: BoardPost = {
      ...newPost,
      id: `post-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setPosts(prev => [post, ...prev]);
  };

  const handleDeletePost = (id: string) => {
    setPosts(prev => prev.filter(post => post.id !== id));
  };

  const handleAnswerInquiry = (id: string, answer: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === id) {
        return {
          ...post,
          status: 'answered' as const,
          answer
        };
      }
      return post;
    }));
  };

  const handleResetToDefault = () => {
    localStorage.removeItem('itcon_site_config');
    localStorage.removeItem('itcon_company_histories');
    localStorage.removeItem('itcon_board_posts');
    localStorage.removeItem('itcon_social_links');
    
    setConfig(defaultSiteConfig);
    setHistories(defaultCompanyHistories);
    setPosts(defaultBoardPosts);
    setSocialLinks({
      kakaotalk: 'https://pf.kakao.com',
      facebook: 'https://facebook.com',
      linkedin: 'https://linkedin.com',
      youtube: 'https://youtube.com'
    });
  };

  const handleSubmitInquiry = (formData: InquiryFormData) => {
    const newInquiry: BoardPost = {
      id: `inquiry-${Date.now()}`,
      boardType: 'inquiry',
      title: formData.title,
      content: `${formData.content}\n\n[고객 상세 정보]\n회사: ${formData.company}\n담당자: ${formData.name}\n이메일: ${formData.email}\n연락처: ${formData.phone}\n관심 제품: ${formData.productCategory}`,
      author: `${formData.name} (${formData.company})`,
      createdAt: new Date().toISOString().split('T')[0],
      status: 'pending',
      isPrivate: formData.isPrivate
    };
    setPosts(prev => [newInquiry, ...prev]);
  };

  // Automatically scroll to top when activeSection changes to simulate actual page routing
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [activeSection]);

  // Define dynamic font family styles in wrapper inline style
  const getFontFamilyStyle = () => {
    switch (config.fontFamily) {
      case 'display': return { fontFamily: '"Space Grotesk", sans-serif' };
      case 'mono': return { fontFamily: '"JetBrains Mono", monospace' };
      default: return { fontFamily: '"Inter", sans-serif' };
    }
  };

  return (
    <div 
      className="min-h-screen bg-white text-slate-800 antialiased selection:bg-blue-600/10 selection:text-blue-600"
      style={getFontFamilyStyle()}
    >
      {/* 1. Header menu */}
      <Header 
        config={config} 
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isAdmin={isAdmin}
        setIsAdmin={setIsAdmin}
        currentUser={currentUser}
        onLogout={handleLogout}
        onOpenAuth={() => setAuthModalOpen(true)}
      />

      {/* 2. Live Admin Dashboard Container (only shown if isAdmin is true) */}
      {isAdmin && (
        <div className="pt-24">
          <AdminDashboard
            config={config}
            onUpdateConfig={handleUpdateConfig}
            histories={histories}
            onUpdateHistories={handleUpdateHistories}
            posts={posts}
            onAddPost={handleAddPost}
            onDeletePost={handleDeletePost}
            onAnswerInquiry={handleAnswerInquiry}
            onResetToDefault={handleResetToDefault}
            socialLinks={socialLinks}
            onUpdateSocialLinks={handleUpdateSocialLinks}
          />
        </div>
      )}

      {/* 3. Main Website Presentation Sections (Home -> 회사소개 -> 제품소개 -> 게시판 -> 문의하기) */}
      <main className="relative min-h-[60vh]">
        <AnimatePresence mode="wait">
          {activeSection === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <Hero config={config} setActiveSection={setActiveSection} />
            </motion.div>
          )}
          {activeSection === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <AboutSection config={config} histories={histories} />
            </motion.div>
          )}
          {activeSection === 'products' && (
            <motion.div
              key="products"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <ProductsSection 
                config={config} 
                products={defaultProducts} 
                setActiveSection={setActiveSection}
                setSelectedProductForInquiry={setSelectedProductForInquiry}
              />
            </motion.div>
          )}
          {activeSection === 'boards' && (
            <motion.div
              key="boards"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <BoardSection 
                config={config} 
                posts={posts} 
                isAdmin={isAdmin}
                onAddPost={handleAddPost}
                onDeletePost={handleDeletePost}
                currentUser={currentUser}
              />
            </motion.div>
          )}
          {activeSection === 'inquiry' && (
            <motion.div
              key="inquiry"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <InquirySection 
                config={config} 
                posts={posts} 
                onSubmitInquiry={handleSubmitInquiry}
                selectedCategory={selectedProductForInquiry}
                setSelectedCategory={setSelectedProductForInquiry}
                isAdmin={isAdmin}
                currentUser={currentUser}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 4. Footer */}
      <Footer 
        config={config} 
        setActiveSection={setActiveSection}
        setIsAdmin={setIsAdmin}
        isAdmin={isAdmin}
        socialLinks={socialLinks}
      />

      {/* 5. User Sign-up / Login Modal */}
      <AuthModal 
        config={config}
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}
