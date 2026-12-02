import { useState, useEffect } from 'react';
import * as React from 'react';
import { LogOut, Plus, User } from 'lucide-react';
import { PawIcon } from '@/components/icons/PawIcon';
import type { User as SupabaseUser } from '@supabase/supabase-js';
import { getOrCreateSupabaseClient } from '@/lib/supabase-client-factory';

import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { AuthForm } from './auth/AuthForm';

interface HeaderProps {
  supabaseUrl: string;
  supabaseKey: string;
  initialUser?: SupabaseUser | null;
}

export function Header({ supabaseUrl, supabaseKey, initialUser }: HeaderProps) {
  const [user, setUser] = useState<SupabaseUser | null>(initialUser || null);
  const [isLoginDrawerOpen, setIsLoginDrawerOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Use singleton client to prevent multiple GoTrueClient instances
  const client = React.useMemo(() => {
    const clientInstance = getOrCreateSupabaseClient(supabaseUrl, supabaseKey);
    if (!clientInstance) {
      throw new Error('Missing Supabase configuration');
    }
    return clientInstance;
  }, [supabaseUrl, supabaseKey]);

  useEffect(() => {
    // Check initial session
    client.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
      if (session?.user) {
        setIsLoginDrawerOpen(false);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [client]);

  const handleLogout = async () => {
    setIsLoading(true);
    await client.auth.signOut();
    setUser(null);
    setIsLoading(false);
    window.location.href = '/';
  };

  const getUserInitials = (email: string | undefined) => {
    if (!email) return 'U';
    return email.charAt(0).toUpperCase();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e5e8df] bg-[#fffefb]/95 backdrop-blur supports-[backdrop-filter]:bg-[#fffefb]/80">
      <div className="mx-auto flex min-h-[5.75rem] max-w-[1280px] flex-nowrap items-center justify-between gap-3 px-4 sm:gap-5 sm:px-6 lg:px-12">
        <a
          href="/"
          className="flex min-h-11 min-w-0 shrink items-center gap-2 text-xl font-extrabold tracking-[-0.5px] text-[#243c2e] focus-visible:ring-2 focus-visible:ring-[#67844f] sm:gap-2.5 sm:text-2xl"
          aria-label="GdziePies — strona główna"
        >
          <span className="flex h-9 w-9 shrink-0 rotate-[-9deg] items-center justify-center rounded-[14px] bg-[#e9efdf] text-[#365b3a] sm:h-10 sm:w-10">
            <PawIcon className="h-5 w-5 sm:h-6 sm:w-6" />
          </span>
          <span className="whitespace-nowrap">
            <span>gdzie</span>
            <span className="text-[#64804c]">pies</span>
            <span className="text-[#ed8557]">.</span>
          </span>
        </a>

        <div className="flex shrink-0 flex-nowrap items-center gap-3 sm:gap-4 md:gap-5">
          <nav aria-label="Menu główne">
            <a
              href="/ogloszenia"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-[#243c2e] transition-colors hover:text-[#b6542d]"
            >
              Ogłoszenia
            </a>
          </nav>
          {user ? (
            <div className="flex items-center gap-3 md:gap-4">
              <a href="/dodaj-ogloszenie">
                <Button
                  size="sm"
                  className="inline-flex min-h-11 gap-2 rounded-xl border-0 bg-[#294e3a] px-5 text-sm font-semibold text-white hover:bg-[#294e3a]/90"
                >
                  <Plus className="h-4 w-4" aria-hidden />
                  <span className="hidden sm:inline">Dodaj ogłoszenie</span>
                  <span className="sm:hidden">Dodaj</span>
                </Button>
              </a>
              <a href="/moje-konto" className="hidden sm:block">
                <Button
                  variant="outline"
                  size="sm"
                  className="min-h-11 rounded-xl border-[#d7ddd0] bg-transparent text-[#243c2e]"
                >
                  <User className="mr-2 h-4 w-4" />
                  Moje konto
                </Button>
              </a>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>{getUserInitials(user.email)}</AvatarFallback>
                    </Avatar>
                    <div className="hidden sm:block text-sm text-left">
                      <div className="font-medium">{user.email}</div>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Moje konto</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <a href="/moje-konto" className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      Panel użytkownika
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    disabled={isLoading}
                    className="text-destructive focus:text-destructive"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Wyloguj się
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : (
            <Drawer open={isLoginDrawerOpen} onOpenChange={setIsLoginDrawerOpen}>
              <div className="flex items-center gap-4">
                <DrawerTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="min-h-11 text-sm font-semibold text-[#243c2e] hover:bg-transparent hover:text-[#b6542d]"
                  >
                    Zaloguj się
                  </Button>
                </DrawerTrigger>
                <a
                  href={`/logowanie?redirectTo=${encodeURIComponent('/dodaj-ogloszenie')}`}
                >
                  <Button
                    size="sm"
                    className="inline-flex min-h-11 gap-2 rounded-xl border-0 bg-[#294e3a] px-5 text-sm font-semibold text-white hover:bg-[#294e3a]/90"
                  >
                    <Plus className="h-4 w-4" aria-hidden />
                    <span className="hidden sm:inline">Dodaj ogłoszenie</span>
                    <span className="sm:hidden">Dodaj</span>
                  </Button>
                </a>
              </div>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>Logowanie</DrawerTitle>
                </DrawerHeader>
                <div className="p-4">
                  <AuthForm
                    mode="login"
                    supabaseUrl={supabaseUrl}
                    supabaseKey={supabaseKey}
                    redirectTo="/"
                  />
                </div>
              </DrawerContent>
            </Drawer>
          )}
        </div>
      </div>
    </header>
  );
}

