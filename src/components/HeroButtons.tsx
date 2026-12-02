import { useState, useEffect } from 'react';
import * as React from 'react';
import { ArrowRight, MapPin, Search } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { getOrCreateSupabaseClient } from '@/lib/supabase-client-factory';

interface HeroButtonsProps {
  supabaseUrl: string;
  supabaseKey: string;
  initialUser?: User | null;
}

export function HeroButtons({ supabaseUrl, supabaseKey, initialUser }: HeroButtonsProps) {
  const [user, setUser] = useState<User | null>(initialUser || null);

  const client = React.useMemo(() => {
    const clientInstance = getOrCreateSupabaseClient(supabaseUrl, supabaseKey);
    if (!clientInstance) {
      throw new Error('Missing Supabase configuration');
    }
    return clientInstance;
  }, [supabaseUrl, supabaseKey]);

  useEffect(() => {
    client.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
    });

    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [client]);

  const handleButtonClick = (type: 'lost' | 'found') => {
    if (user) {
      window.location.href = `/dodaj-ogloszenie?type=${type}`;
      return;
    }
    const redirectTo = `/dodaj-ogloszenie?type=${type}`;
    window.location.href = `/logowanie?redirectTo=${encodeURIComponent(redirectTo)}`;
  };

  return (
    <div className="mt-7 flex flex-wrap gap-3">
      <button
        type="button"
        onClick={() => handleButtonClick('lost')}
        className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-[#ed865c] px-5 text-sm font-semibold text-[#382416] transition hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-4"
        aria-label="Zaginął mi zwierzak — dodaj ogłoszenie"
      >
        <Search className="h-[18px] w-[18px] shrink-0" aria-hidden />
        Zaginął mi zwierzak
        <ArrowRight className="ml-2 h-4 w-4 shrink-0" aria-hidden />
      </button>
      <button
        type="button"
        onClick={() => handleButtonClick('found')}
        className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-[#d7ddd0] bg-[#fffefb] px-5 text-sm font-semibold text-[#243c2e] transition hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-4"
        aria-label="Znalazłem zwierzaka — dodaj ogłoszenie"
      >
        <MapPin className="h-[18px] w-[18px] shrink-0" aria-hidden />
        Znalazłem zwierzaka
      </button>
    </div>
  );
}