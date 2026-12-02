"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  FlaskConical,
  MessageCircleQuestion,
  Microscope,
  PartyPopper,
  Users,
} from "lucide-react";
import { CARD, SCROLLER } from "./cardStyles";

// 「掲示板でできること」の横に流れるカード。
const BOARD_USES = [
  {
    icon: MessageCircleQuestion,
    tag: "質問・相談",
    category: "質問・相談",
    title: "わからないことは、\n先輩に聞こう。",
    text: "授業や大学生活について、先輩や同級生に質問できます。",
  },
  {
    icon: ClipboardList,
    tag: "アンケート協力",
    category: "アンケート",
    title: "回答を、\n集めよう。",
    text: "授業や研究などのアンケートへの協力を募集できます。",
  },
  {
    icon: FlaskConical,
    tag: "実験協力",
    category: "実験協力",
    title: "実験の参加者を、\n見つけよう。",
    text: "認知科学などの実験に協力してくれる学生を募集できます。",
  },
  {
    icon: Users,
    tag: "メンバー募集",
    category: "メンバー募集",
    title: "仲間を、\n探そう。",
    text: "サークルやプロジェクトなどのメンバーを募集できます。",
  },
  {
    icon: Microscope,
    tag: "研究・研究室紹介",
    category: null,
    title: "研究を、\n伝えよう。",
    text: "自分の研究や興味のある研究について紹介できます。",
  },
  {
    icon: PartyPopper,
    tag: "学生活動・イベント",
    category: "イベント",
    title: "イベントを、\n広めよう。",
    text: "学生同士の交流やイベントの情報を共有できます。",
  },
] as const;

export default function BoardUsesCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: direction * 360,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <div>
      <div
        ref={scrollerRef}
        onScroll={updateScrollState}
        className={SCROLLER}
      >
        {BOARD_USES.map((use) => {
          const href = use.category
            ? `/board?category=${encodeURIComponent(use.category)}`
            : "/board";

          return (
            <Link key={use.tag} href={href} className={CARD}>
              <p className="mb-2 text-sm font-semibold text-link-on-dark">
                {use.tag}
              </p>
              <h3 className="headline whitespace-pre-line text-[26px] leading-[1.15] md:text-3xl">
                {use.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/90">
                {use.text}
              </p>
              <div className="mt-auto flex items-end justify-between pt-6">
                <span className="text-sm font-medium text-link-on-dark group-hover:underline">
                  {use.category ? "このカテゴリを見る ›" : "掲示板を見る ›"}
                </span>
                <use.icon
                  aria-hidden="true"
                  strokeWidth={1.25}
                  className="h-14 w-14 text-white/90 transition duration-500 group-hover:-translate-y-1 group-hover:text-white"
                />
              </div>
            </Link>
          );
        })}
      </div>

      {/* PCでも横に送れるように、左右のスクロールボタンを配置 */}
      <div className="mx-auto mt-6 flex max-w-6xl items-center justify-end gap-3 px-4 sm:px-6">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          disabled={!canPrev}
          aria-label="前のカードへスクロール"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/20 backdrop-blur transition hover:bg-white/25 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronLeft aria-hidden="true" className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          disabled={!canNext}
          aria-label="次のカードへスクロール"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/20 backdrop-blur transition hover:bg-white/25 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronRight aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
