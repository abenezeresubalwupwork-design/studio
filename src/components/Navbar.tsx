"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ArrowUpDown, User, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Home', href: '/', icon: Home },
    { label: 'Withdraw/Deposit', href: '/transactions', icon: ArrowUpDown },
    { label: 'Profile', href: '/profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-border sm:top-0 sm:bottom-auto md:px-8">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between h-16 px-4">
        <div className="hidden sm:flex items-center gap-2 font-headline font-bold text-primary text-xl">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <ShieldCheck className="text-white w-5 h-5" />
          </div>
          <span>ConnectFunds</span>
        </div>

        <div className="flex w-full sm:w-auto justify-around sm:justify-end items-center h-full gap-4 md:gap-8">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col sm:flex-row items-center gap-1 sm:gap-2 px-3 py-2 text-xs sm:text-sm font-medium transition-colors",
                  isActive ? "text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-primary"
                )}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
          
          <Link
            href="/admin"
            className={cn(
              "hidden md:flex items-center gap-2 px-4 py-2 bg-secondary/50 rounded-full text-xs font-semibold hover:bg-secondary transition-colors",
              pathname.startsWith('/admin') ? "text-primary ring-1 ring-primary" : "text-muted-foreground"
            )}
          >
            <ShieldCheck className="w-4 h-4" />
            Admin
          </Link>
        </div>
      </div>
    </nav>
  );
}
