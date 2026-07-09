import React, { useState, useEffect } from 'react';
import { 
  Megaphone, MessageSquare, Search, User, Calendar, Eye, X, PlusCircle, AlertCircle, Trash2 
} from 'lucide-react';
import { SiteConfig, BoardPost, UserAccount } from '../types';

interface BoardSectionProps {
  config: SiteConfig;
  posts: BoardPost[];
  isAdmin: boolean;
  onAddPost: (post: Omit<BoardPost, 'id' | 'createdAt'>) => void;
  onDeletePost: (id: string) => void;
  currentUser: UserAccount | null;
}

export default function BoardSection({
  config,
  posts,
  isAdmin,
  onAddPost,
  onDeletePost,
  currentUser
}: BoardSectionProps) {
  const [activeTab, setActiveTab] = useState<'notice' | 'customer'>('notice');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState<BoardPost | null>(null);
  
  // Quick direct user post composer simulation state
  const [isComposing, setIsComposing] = useState(false);
  const [composeTitle, setComposeTitle] = useState('');
  const [composeContent, setComposeContent] = useState('');
  const [composeAuthor, setComposeAuthor] = useState('');

  // Auto-fill author name from currentUser if logged in
  useEffect(() => {
    if (isComposing) {
      if (activeTab === 'notice') {
        setComposeAuthor(isAdmin ? '관리자' : '');
      } else {
        setComposeAuthor(currentUser ? currentUser.name : '');
      }
    }
  }, [currentUser, isComposing, activeTab, isAdmin]);

  // Filter posts based on activeTab and searchQuery
  const filteredPosts = posts.filter(post => {
    if (post.boardType !== activeTab) return false;
    if (!searchQuery.trim()) return true;
    
    const query = searchQuery.toLowerCase();
    return (
      post.title.toLowerCase().includes(query) ||
      post.content.toLowerCase().includes(query) ||
      post.author.toLowerCase().includes(query)
    );
  });

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!composeTitle.trim() || !composeContent.trim() || !composeAuthor.trim()) {
      alert('모든 빈칸을 채워주세요.');
      return;
    }

    onAddPost({
      boardType: activeTab,
      title: composeTitle,
      content: composeContent,
      author: composeAuthor
    });

    // Reset composer
    setComposeTitle('');
    setComposeContent('');
    setComposeAuthor('');
    setIsComposing(false);
  };

  return (
    <section id="boards" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Headings */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span 
            className="text-xs font-bold uppercase tracking-widest font-display"
            style={{ color: config.primaryColor }}
          >
            COMMUNITY & NEWS
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
            ITCON 소통 게시판
          </h2>
          <p className="text-slate-500 font-medium text-lg">
            새로운 소식과 고객님들이 직접 작성한 후기를 만나보세요.
          </p>
        </div>

        {/* Board Search and Tab Selector Navigation */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          
          {/* Dual Tab Controller */}
          <div className="flex p-1 bg-slate-50 border border-slate-100 rounded-xl max-w-sm w-full md:w-auto">
            <button
              id="tab-notice-btn"
              onClick={() => {
                setActiveTab('notice');
                setIsComposing(false);
              }}
              className={`flex-1 md:flex-none flex items-center justify-center space-x-2 px-5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'notice'
                  ? 'bg-white text-slate-800 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Megaphone className="w-3.5 h-3.5" />
              <span>공지사항</span>
            </button>
            <button
              id="tab-customer-btn"
              onClick={() => {
                setActiveTab('customer');
                setIsComposing(false);
              }}
              className={`flex-1 md:flex-none flex items-center justify-center space-x-2 px-5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'customer'
                  ? 'bg-white text-slate-800 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>고객게시판</span>
            </button>
          </div>

          {/* Search box and fast creator */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative max-w-xs w-full sm:w-64">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search className="w-3.5 h-3.5" />
              </span>
              <input
                id="board-search-input"
                type="text"
                placeholder="제목, 내용 또는 작성자 검색"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-slate-100 rounded-xl text-xs font-semibold focus:outline-none focus:border-slate-300 transition-all bg-slate-50/50 text-slate-700 placeholder:text-slate-400"
              />
            </div>

            {/* Simulated Fast post button */}
            <button
              id="board-write-toggle"
              onClick={() => setIsComposing(!isComposing)}
              className="inline-flex items-center space-x-1.5 px-4.5 py-2 rounded-xl text-white font-bold text-xs transition-all hover:opacity-95 cursor-pointer shadow-xs"
              style={{ backgroundColor: config.primaryColor }}
            >
              <PlusCircle className="w-4 h-4" />
              <span>{isComposing ? '글쓰기 닫기' : '글쓰기 작성'}</span>
            </button>
          </div>
        </div>

        {/* Fast User/Admin Compose Panel */}
        {isComposing && (
          <form 
            id="board-composer-form"
            onSubmit={handleComposeSubmit}
            className="mb-8 p-6 rounded-2xl border border-slate-100 bg-slate-50/30 space-y-4 animate-in fade-in slide-in-from-top-4 duration-300"
          >
            <div className="flex items-center space-x-2 text-slate-700">
              <PlusCircle className="w-4 h-4" style={{ color: config.primaryColor }} />
              <h4 className="font-bold text-xs uppercase tracking-widest text-slate-500">
                [{activeTab === 'notice' ? '공지사항' : '고객게시판'}] 신규 게시글 작성
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">글 제목</label>
                <input
                  id="compose-title"
                  type="text"
                  required
                  placeholder="게시글 제목을 작성해 주세요"
                  value={composeTitle}
                  onChange={(e) => setComposeTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-100 rounded-xl text-xs font-semibold focus:outline-none bg-white focus:border-slate-300 text-slate-700"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">작성자</label>
                <input
                  id="compose-author"
                  type="text"
                  required
                  placeholder={activeTab === 'notice' ? '관리자' : '홍길동'}
                  value={composeAuthor}
                  onChange={(e) => setComposeAuthor(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-100 rounded-xl text-xs font-semibold focus:outline-none bg-white focus:border-slate-300 text-slate-700"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">글 내용</label>
              <textarea
                id="compose-content"
                required
                rows={5}
                placeholder="사유 또는 상세 내용을 작성해주세요."
                value={composeContent}
                onChange={(e) => setComposeContent(e.target.value)}
                className="w-full px-3 py-2 border border-slate-100 rounded-xl text-xs font-semibold focus:outline-none bg-white focus:border-slate-300 text-slate-700 resize-none leading-relaxed"
              />
            </div>

            <div className="flex justify-end space-x-2 pt-2">
              <button
                type="button"
                onClick={() => setIsComposing(false)}
                className="px-4 py-2 border border-slate-100 text-slate-500 rounded-xl text-xs font-bold bg-white hover:bg-slate-50 cursor-pointer"
              >
                취소
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-white rounded-xl text-xs font-bold cursor-pointer"
                style={{ backgroundColor: config.primaryColor }}
              >
                게시물 등록하기
              </button>
            </div>
          </form>
        )}

        {/* Board List Grid or Table */}
        <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-xs">
          
          {/* List Headers */}
          <div className="hidden sm:grid grid-cols-12 gap-4 px-6 py-3 bg-slate-50/60 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            <div className="col-span-1 text-center">번호</div>
            <div className="col-span-7">글 제목</div>
            <div className="col-span-2 text-center">작성자</div>
            <div className="col-span-2 text-center">등록일</div>
          </div>

          {/* Posts list */}
          {filteredPosts.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {filteredPosts.map((post, idx) => (
                <div
                  id={`post-row-${post.id}`}
                  key={post.id}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 px-6 py-4 items-center hover:bg-slate-50/60 transition-colors group cursor-pointer"
                >
                  {/* ID / Counter */}
                  <div 
                    onClick={() => setSelectedPost(post)}
                    className="col-span-1 hidden sm:block text-center text-xs font-semibold text-slate-400 font-mono"
                  >
                    {filteredPosts.length - idx}
                  </div>

                  {/* Title */}
                  <div 
                    onClick={() => setSelectedPost(post)}
                    className="col-span-12 sm:col-span-7 flex items-center space-x-2.5"
                  >
                    <span 
                      className="text-xs font-extrabold px-2 py-0.5 rounded-md uppercase font-mono tracking-wider shrink-0"
                      style={{ 
                        backgroundColor: post.boardType === 'notice' ? `${config.primaryColor}15` : '#f1f5f9',
                        color: post.boardType === 'notice' ? config.primaryColor : '#475569'
                      }}
                    >
                      {post.boardType === 'notice' ? '공지' : '후기'}
                    </span>
                    <span className="font-bold text-slate-800 text-sm tracking-tight line-clamp-1 group-hover:text-blue-600 transition-colors">
                      {post.title}
                    </span>
                  </div>

                  {/* Author info (Mobile adaptive layout too) */}
                  <div 
                    onClick={() => setSelectedPost(post)}
                    className="col-span-6 sm:col-span-2 sm:text-center flex sm:justify-center items-center space-x-1.5 text-xs text-slate-500 font-medium"
                  >
                    <User className="w-3.5 h-3.5 text-slate-400 sm:hidden" />
                    <span className="sm:text-center truncate max-w-[120px]">{post.author}</span>
                  </div>

                  {/* Date (and Delete action for admins!) */}
                  <div className="col-span-6 sm:col-span-2 flex items-center justify-between sm:justify-center gap-2 text-xs text-slate-400 font-medium">
                    <div className="flex items-center space-x-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-300 sm:hidden" />
                      <span className="font-mono text-center">{post.createdAt}</span>
                    </div>

                    {isAdmin && (
                      <button
                        id={`delete-post-${post.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if(confirm('이 게시글을 삭제하시겠습니까?')) {
                            onDeletePost(post.id);
                          }
                        }}
                        className="p-1 rounded text-red-500 hover:bg-red-50 cursor-pointer"
                        title="삭제"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                </div>
              ))}
            </div>
          ) : (
            <div className="p-16 text-center space-y-3">
              <AlertCircle className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-slate-400 font-medium text-sm">해당 검색어와 일치하는 게시글이 없습니다.</p>
              <button 
                onClick={() => setSearchQuery('')}
                className="text-xs font-bold underline transition-all"
                style={{ color: config.primaryColor }}
              >
                검색 필터 초기화
              </button>
            </div>
          )}
        </div>

        {/* Selected Post Viewer Overlay Modal */}
        {selectedPost && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-xl w-full max-h-[85vh] overflow-y-auto shadow-2xl p-8 relative border border-slate-100 animate-in fade-in zoom-in duration-300">
              
              <button
                id="post-viewer-close"
                onClick={() => setSelectedPost(null)}
                className="absolute top-6 right-6 w-8 h-8 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 flex items-center justify-center transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-6">
                
                {/* Header categories */}
                <div className="space-y-2">
                  <span 
                    className="text-xs font-bold uppercase tracking-widest"
                    style={{ color: selectedPost.boardType === 'notice' ? config.primaryColor : config.pointColor }}
                  >
                    {selectedPost.boardType === 'notice' ? 'NOTICE / 공식 안내' : 'CUSTOMER REVIEW / 실구축 후기'}
                  </span>
                  <h4 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight leading-snug">
                    {selectedPost.title}
                  </h4>
                </div>

                {/* Meta details */}
                <div className="flex items-center space-x-6 py-3 border-y border-slate-100 text-xs text-slate-500 font-medium font-mono">
                  <div className="flex items-center space-x-1.5">
                    <User className="w-4 h-4 text-slate-400" />
                    <span>작성자: <strong className="text-slate-700">{selectedPost.author}</strong></span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span>등록일자: {selectedPost.createdAt}</span>
                  </div>
                </div>

                {/* Article Content Body */}
                <div className="text-sm text-slate-600 leading-relaxed whitespace-pre-line bg-slate-50/50 p-5 rounded-2xl border border-slate-100 min-h-[160px]">
                  {selectedPost.content}
                </div>

                {/* Actions close */}
                <div className="flex justify-end pt-2 border-t border-slate-100">
                  <button
                    id="post-viewer-close-btn"
                    onClick={() => setSelectedPost(null)}
                    className="px-5 py-2.5 rounded-xl text-white font-bold text-xs cursor-pointer shadow-xs"
                    style={{ backgroundColor: config.primaryColor }}
                  >
                    확인 및 목록으로
                  </button>
                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
