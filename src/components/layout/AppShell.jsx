import React, { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { MobileNav } from './MobileNav';
import { CampusHubLogo } from '../brand/CampusHubLogo';
import { IconButton } from '../ui/IconButton';
import { Toast } from '../ui/Toast';

export function AppShell() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [pathname]);
  return (
    <div className="flex min-h-screen bg-cream text-ink">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className="min-w-0 flex-1">
        <header className="flex h-16 items-center justify-between border-b border-ink-line px-4 lg:hidden">
          <CampusHubLogo />
          <IconButton icon={Menu} label="Open menu" onClick={() => setOpen(true)} />
        </header>
        <main className="mx-auto max-w-[1240px] px-4 pb-32 pt-7 sm:px-8 lg:pb-16 lg:pt-10"><Outlet /></main>
      </div>
      <MobileNav />
      <Toast />
    </div>
  );
}
