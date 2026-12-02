'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Menu, X } from 'lucide-react';

const NAV = [
  { href: '/board', label: '掲示板' },
  { href: '/reviews', label: '授業評価' },
  { href: '/calendar', label: 'カレンダー' },
  { href: '/labs', label: '研究室・教授' },
  { href: '/links', label: 'リンク' },
  { href: '/settings', label: '設定' },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    // 半透明のすりガラスのバー。下の内容がうっすら透ける
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/80 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-12 max-w-5xl items-center justify-between gap-6 px-4 sm:px-6">

        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="shrink-0 text-[15px] font-semibold tracking-tight text-ink transition-opacity hover:opacity-70"
        >
          CIT LINK<span className="text-action">.</span>
        </Link>

        {/* デスクトップ・タブレット：横並びナビゲーション */}
        <nav aria-label="メインナビゲーション" className="hidden items-center gap-6 text-xs sm:flex md:gap-8">
          {NAV.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`shrink-0 transition-colors ${
                  active
                    ? 'font-semibold text-action'
                    : 'text-ink/80 hover:text-ink'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* スマホ：途切れを防ぐメニューボタン */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'メニューを閉じる' : 'メニューを開く'}
          className="flex h-10 w-10 items-center justify-center rounded-full text-ink/80 transition hover:bg-black/5 hover:text-ink sm:hidden"
        >
          {menuOpen ? (
            <X aria-hidden="true" className="h-5 w-5" />
          ) : (
            <Menu aria-hidden="true" className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* スマホ用ドロップダウンメニュー */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="モバイルナビゲーション"
          className="border-t border-black/10 bg-white/95 px-4 py-3 backdrop-blur-xl sm:hidden"
        >
          <ul className="divide-y divide-black/5">
            {NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center justify-between py-3 text-[15px] transition ${
                      active
                        ? 'font-semibold text-action'
                        : 'text-ink/90 hover:text-action'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight
                      aria-hidden="true"
                      className="h-4 w-4 text-black/25"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}

