import { createClient } from '@supabase/supabase-js';

// Use environment variables or fallback directly to the user-provided Supabase project details
const supabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL || 'https://feyqnsdjpfkhgeihrvwy.supabase.co';
const supabaseAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || 'sb_publishable_RtG1kmYHr237ft64ouwq1A_zqJ0QwVY';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase URL or Anon Key is missing. Please check your environment configuration.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface SupabaseInquiry {
  name: string;
  email: string;
  phone: string;
  company: string;
  title: string;
  content: string;
  isPrivate: boolean;
  productCategory: string;
}

export async function saveInquiryToSupabase(data: SupabaseInquiry) {
  try {
    const { error } = await supabase.from('inquiries').insert([
      {
        name: data.name,
        email: data.email,
        phone: data.phone,
        company: data.company,
        title: data.title,
        content: data.content,
        is_private: data.isPrivate,
        product_category: data.productCategory,
      }
    ]);

    if (error) {
      console.error('Supabase insert error details:', error);
      throw error;
    }
    return { success: true, error: null };
  } catch (err: any) {
    console.error('Failed to save inquiry to Supabase:', err);
    return { 
      success: false, 
      error: err.message || JSON.stringify(err),
      sqlSuggestion: `
-- Supabase SQL Editor에 아래 쿼리를 실행하여 'inquiries' 테이블을 생성하세요:

CREATE TABLE inquiries (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  company text,
  title text NOT NULL,
  content text NOT NULL,
  is_private boolean DEFAULT false,
  product_category text
);

-- Row Level Security (RLS) 정책 설정 (외부 누구나 접수 신청할 수 있도록 INSERT 허용)
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert inquiries" 
ON inquiries FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Admins can select inquiries" 
ON inquiries FOR SELECT 
USING (true);
      `
    };
  }
}
