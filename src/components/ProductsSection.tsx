import React, { useState } from 'react';
import { 
  Server, ShieldAlert, FileText, Database, ShieldCheck, ArrowRight, X, Info, HelpCircle, HardDrive, Cpu, CheckCircle2 
} from 'lucide-react';
import { SiteConfig, Product } from '../types';

interface ProductsSectionProps {
  config: SiteConfig;
  products: Product[];
  setActiveSection: (section: string) => void;
  setSelectedProductForInquiry: (category: string) => void;
}

export default function ProductsSection({ 
  config, 
  products, 
  setActiveSection,
  setSelectedProductForInquiry
}: ProductsSectionProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleInquiryRedirect = (category: string) => {
    setSelectedProductForInquiry(category);
    setSelectedProduct(null); // Close modal
    setActiveSection('inquiry');
  };

  // Helper to map category to relevant icon
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'redundancy':
        return <ShieldAlert className="w-6 h-6" />;
      case 'doc_central':
        return <FileText className="w-6 h-6" />;
      case 'storage':
        return <Database className="w-6 h-6" />;
      case 'server':
        return <Server className="w-6 h-6" />;
      default:
        return <Info className="w-6 h-6" />;
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'redundancy':
        return '이중화 솔루션 (High Availability)';
      case 'doc_central':
        return '문서중앙화 (CloudDocs)';
      case 'storage':
        return '분산 스토리지 (SAN/NAS)';
      case 'server':
        return '가상화 엔터프라이즈 서버';
      default:
        return '솔루션';
    }
  };

  return (
    <section id="products" className="py-24 bg-slate-50/50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Headings */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <span 
            className="text-xs font-bold uppercase tracking-widest font-display"
            style={{ color: config.primaryColor }}
          >
            ENTERPRISE SOLUTIONS
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
            서버 스토리지 및 핵심 소프트웨어 라인업
          </h2>
          <p className="text-slate-500 font-medium text-lg">
            ITCON만의 완벽한 이중화 무중단 이중화 솔루션과 최고 보안성의 문서중앙화 패키지
          </p>
        </div>

        {/* Dynamic Products Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {products.map((product) => {
            const isMainProduct = product.category === 'redundancy' || product.category === 'doc_central';
            return (
              <div 
                id={`product-card-${product.id}`}
                key={product.id}
                className={`group bg-white rounded-2xl border border-slate-100 p-8 shadow-xs hover:border-slate-200 hover:shadow-sm transition-all duration-300 flex flex-col justify-between relative overflow-hidden ${
                  isMainProduct ? 'ring-2 ring-slate-100' : ''
                }`}
              >
                {isMainProduct && (
                  <div 
                    className="absolute top-0 right-0 text-white text-[9px] font-bold px-3 py-1 rounded-bl-xl tracking-widest uppercase"
                    style={{ backgroundColor: config.primaryColor }}
                  >
                    RECOMMENDED
                  </div>
                )}

                <div className="space-y-6">
                  {/* Category Banner & Icon */}
                  <div className="flex items-center justify-between">
                    <div 
                      className="w-10 h-10 rounded-xl text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform duration-300"
                      style={{ backgroundColor: config.primaryColor }}
                    >
                      {getCategoryIcon(product.category)}
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 font-mono tracking-wider">
                      {product.name}
                    </span>
                  </div>

                  {/* Title and summary */}
                  <div className="space-y-3">
                    <span 
                      className="text-[11px] font-bold tracking-widest uppercase font-display"
                      style={{ color: config.pointColor }}
                    >
                      {getCategoryLabel(product.category)}
                    </span>
                    <h3 className="text-xl font-bold text-slate-800 tracking-tight leading-snug group-hover:text-slate-950 transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {product.summary}
                    </p>
                  </div>

                  {/* Tiny specifications list */}
                  <ul className="space-y-2.5 border-t border-slate-100 pt-5 text-xs text-slate-600">
                    {product.features.slice(0, 3).map((feat, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="font-semibold text-slate-600 line-clamp-1">{feat}</span>
                      </li>
                    ))}
                    {product.features.length > 3 && (
                      <li className="text-slate-400 pl-6 text-[11px] italic font-semibold">
                        외 {product.features.length - 3}개 핵심 규격 추가 지원...
                      </li>
                    )}
                  </ul>
                </div>

                {/* Bottom Interactive Buttons */}
                <div className="flex items-center justify-between mt-8 pt-5 border-t border-slate-100 gap-3">
                  <button
                    id={`product-detail-btn-${product.id}`}
                    onClick={() => setSelectedProduct(product)}
                    className="flex-1 inline-flex items-center justify-center space-x-1.5 py-2.5 rounded-xl border border-slate-100 hover:bg-slate-50 text-slate-600 font-bold text-xs transition-colors cursor-pointer"
                  >
                    <span>상세 아키텍처 및 상세설명</span>
                  </button>
                  <button
                    id={`product-inquiry-btn-${product.id}`}
                    onClick={() => handleInquiryRedirect(product.category)}
                    className="px-5 py-2.5 rounded-xl text-white font-bold text-xs flex items-center space-x-1.5 transition-all hover:opacity-95 cursor-pointer shadow-xs"
                    style={{ backgroundColor: config.primaryColor }}
                  >
                    <span>견적 문의</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed Product Specifications Overlay Modal */}
        {selectedProduct && (
          <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-sm relative border border-slate-100 animate-in fade-in zoom-in duration-300">
              
              {/* Header Visual Banner */}
              <div className="relative h-48 bg-slate-100 overflow-hidden">
                <img 
                  src={selectedProduct.imageUrl} 
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-transparent flex flex-col justify-end p-6" />
                <button
                  id="modal-close-btn"
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur-xs text-white flex items-center justify-center transition-all cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-6 z-10 text-white">
                  <span 
                    className="text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-md mr-2 text-white"
                    style={{ backgroundColor: config.primaryColor }}
                  >
                    {selectedProduct.category}
                  </span>
                  <span className="text-xs font-mono font-medium text-slate-300">{selectedProduct.name}</span>
                  <h4 className="text-xl font-bold tracking-tight mt-1">{selectedProduct.title}</h4>
                </div>
              </div>

              {/* Modal Contents */}
              <div className="p-8 space-y-6">
                
                {/* Long description */}
                <div className="space-y-2">
                  <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">솔루션 개요 및 정의</h5>
                  <p className="text-sm text-slate-500 leading-relaxed whitespace-pre-line">
                    {selectedProduct.description}
                  </p>
                </div>

                {/* Features Specifications checklist */}
                <div className="space-y-4">
                  <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">상세 기술 및 하드웨어 규격</h5>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedProduct.features.map((feat, index) => (
                      <div 
                        key={index} 
                        className="p-3 rounded-xl bg-slate-50 border border-slate-100/60 flex items-start space-x-2.5"
                      >
                        <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-xs font-semibold text-slate-600 leading-tight">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Integration Info Box */}
                <div className="p-4 rounded-xl bg-blue-50/30 border border-blue-100/50 flex items-start space-x-3">
                  <HelpCircle className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                  <div className="text-xs text-slate-500 leading-relaxed">
                    <strong className="text-slate-700 font-bold">도입 및 호환성 지원 안내:</strong> ITCON의 모든 솔루션은 전담 엔지니어가 사전 인프라 실사와 가상 환경(VM) 모의 테스트를 완벽히 마친 후 구축을 개시합니다. 기존 스토리지 및 네트워크 변경 없이 연동 가능합니다.
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-100">
                  <button
                    id="modal-cancel-btn"
                    onClick={() => setSelectedProduct(null)}
                    className="px-5 py-2.5 rounded-xl border border-slate-100 text-slate-600 hover:bg-slate-50 font-bold text-xs cursor-pointer"
                  >
                    닫기
                  </button>
                  <button
                    id="modal-confirm-inquiry-btn"
                    onClick={() => handleInquiryRedirect(selectedProduct.category)}
                    className="px-6 py-2.5 rounded-xl text-white font-bold text-xs flex items-center space-x-1.5 shadow-xs transition-all hover:opacity-95 cursor-pointer"
                    style={{ backgroundColor: config.primaryColor }}
                  >
                    <span>이 제품 상세 상담 문의하기</span>
                    <ArrowRight className="w-3.5 h-3.5" />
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
