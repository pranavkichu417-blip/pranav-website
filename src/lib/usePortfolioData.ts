import { useEffect, useState } from 'react';
import { supabase, type Book, type Profile } from '@/lib/supabase';

interface PortfolioData {
  profile: Profile | null;
  books: Book[];
  loading: boolean;
}

export function usePortfolioData(): PortfolioData {
  const [data, setData] = useState<PortfolioData>({
    profile: null,
    books: [],
    loading: true,
  });

  useEffect(() => {
    async function load() {
      const [profileRes, booksRes] =
        await Promise.all([
          supabase.from('profile').select('*').limit(1).maybeSingle(),
          supabase.from('books').select('*').order('sort_order'),
        ]);
      setData({
        profile: profileRes.data ?? null,
        books: booksRes.data ?? [],
        loading: false,
      });
    }
    load();
  }, []);

  return data;
}
