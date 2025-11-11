"use client";

import { Search, Heart, ShoppingCart, User } from "lucide-react";
import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">
                I
              </span>
            </div>
            <span className="text-xl font-bold text-foreground hidden sm:inline">
              인프런
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6 flex-1 mx-8">
            <Link
              href="#"
              className="text-foreground hover:text-primary transition-colors text-sm"
            >
              강의
            </Link>
            <Link
              href="/roadmap"
              className="text-foreground hover:text-primary transition-colors text-sm"
            >
              로드맵
            </Link>
            <Link
              href="#"
              className="text-foreground hover:text-primary transition-colors text-sm"
            >
              커뮤니티
            </Link>
            <Link
              href="#"
              className="text-foreground hover:text-primary transition-colors text-sm"
            >
              이벤트
            </Link>
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <button className="text-foreground hover:text-primary transition-colors hidden sm:block">
              <Search className="w-5 h-5" />
            </button>
            <button className="text-foreground hover:text-primary transition-colors hidden sm:block">
              <Heart className="w-5 h-5" />
            </button>
            <button className="text-foreground hover:text-primary transition-colors">
              <ShoppingCart className="w-5 h-5" />
            </button>
            <button className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
