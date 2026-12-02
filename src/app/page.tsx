import Link from "next/link";
import RecentPosts from "../components/RecentPosts";
import RecentReviews from "../components/RecentReviews";
import HeroSlideshow from "../components/HeroSlideshow";
import BoardUsesCarousel from "../components/BoardUsesCarousel";
import {
  CalendarDays,
  MessagesSquare,
  Microscope,
  NotebookPen,
} from "lucide-react";

// 「CIT LINKでできること」の大きなタイル。dark は赤いタイル。
const FEATURES = [
  { href: "/board", icon: MessagesSquare, title: "掲示板", text: "質問・アンケート・実験協力・メンバー募集を、学年を越えて。", cta: "掲示板を見る", dark: true },
  { href: "/reviews", icon: NotebookPen, title: "授業評価", text: "先輩たちが残した、授業の難易度と負担。", cta: "授業評価を見る", dark: false },
  { href: "/calendar", icon: CalendarDays, title: "カレンダー", text: "オフィスアワーやイベントの予定を、ひと目で。", cta: "予定を見る", dark: false },
  { href: "/labs", icon: Microscope, title: "研究室・教授", text: "認知情報科学科の研究室と、教授の研究。", cta: "研究室を見る", dark: true },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-ink">

      {/* メインビジュアル：中央に大きな見出し、その下に写真のスライドショー */}
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-16 text-center sm:px-6 md:pt-24">

        <p className="animate-rise-in mb-3 text-lg font-semibold text-action md:text-xl">
          認知情報科学科 学生ポータル
        </p>

        <h1 className="headline animate-rise-in mx-auto mb-6 max-w-4xl text-5xl [animation-delay:100ms] sm:text-6xl md:text-[88px]">
          学年を越えて、
          <br />
          学生をつなぐ。
        </h1>

        <p className="animate-rise-in mx-auto mb-10 max-w-2xl text-xl leading-relaxed text-subtle [animation-delay:200ms] md:text-2xl">
          質問・募集・研究・イベント。
          <br className="hidden sm:block" />
          認知情報科学科の学生のための情報共有の場所です。
        </p>

        <div className="animate-rise-in mb-16 flex flex-wrap items-center justify-center gap-4 [animation-delay:300ms]">
          <Link
            href="/board"
            className="rounded-full bg-action px-7 py-3 text-[17px] text-white transition hover:bg-action-dark"
          >
            掲示板を見る
          </Link>
          <Link
            href="/board/new"
            className="rounded-full border border-action px-7 py-3 text-[17px] text-action transition hover:bg-action hover:text-white"
          >
            投稿する
          </Link>
        </div>

        <div className="animate-rise-in [animation-delay:450ms]">
          <HeroSlideshow />
        </div>
      </section>


      {/* 新着情報：大きな注目記事と、細い線で区切った一覧 */}
      <section className="border-t border-black/5 bg-white py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="headline text-4xl md:text-6xl">新着情報。</h2>
              <p className="mt-4 text-lg text-subtle">掲示板の最新の投稿です。</p>
            </div>
            <Link href="/board" className="text-[17px] text-action hover:underline">
              すべて見る ›
            </Link>
          </div>

          <RecentPosts />
        </div>
      </section>


      {/* 授業評価：製品の比較表のように、3つを細い線で区切って並べる */}
      <section className="bg-mist py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="headline text-4xl md:text-6xl">授業評価。</h2>
              <p className="mt-4 text-lg text-subtle">先輩たちが残した授業の難易度や負担をチェックできます。</p>
            </div>
            <Link href="/reviews" className="shrink-0 text-[17px] text-action hover:underline">
              すべて見る ›
            </Link>
          </div>

          <RecentReviews />
        </div>
      </section>


      {/* CIT LINKでできること：他のセクションと角丸・幅を揃え、下の赤い帯と十分に余白をとる */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12">
            <h2 className="headline text-4xl md:text-6xl">CIT LINKでできること。</h2>
            <p className="mt-4 text-lg text-subtle">学年を越えた交流と情報共有を、4つの機能で支えます。</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {FEATURES.map((f) => (
              <Link
                key={f.href}
                href={f.href}
                className={`group flex min-h-[300px] flex-col items-center overflow-hidden rounded-[28px] px-8 pt-12 text-center transition duration-300 md:min-h-[350px] ${
                  f.dark
                    ? "bg-gradient-to-br from-action to-brand-deep text-white hover:brightness-105"
                    : "bg-mist text-ink hover:bg-[#ececf0]"
                }`}
              >
                <h3 className="headline mb-3 text-4xl md:text-5xl">{f.title}</h3>
                <p className={`mb-5 max-w-md text-lg leading-relaxed md:text-xl ${f.dark ? "text-white/95" : "text-subtle"}`}>
                  {f.text}
                </p>
                <span className={`text-[17px] font-medium ${f.dark ? "text-link-on-dark" : "text-action"} group-hover:underline`}>
                  {f.cta} ›
                </span>
                <f.icon
                  aria-hidden="true"
                  strokeWidth={1.1}
                  className={`mt-auto mb-10 h-20 w-20 transition duration-500 group-hover:-translate-y-1.5 md:h-24 md:w-24 ${
                    f.dark ? "text-white/90" : "text-action"
                  }`}
                />
              </Link>
            ))}
          </div>
        </div>
      </section>


      {/* 掲示板でできること：赤い背景に、半透明の白いカードが横に流れる */}
      <section className="bg-gradient-to-br from-action via-[#8f383c] to-brand-deep py-24 text-white">

        <div className="mx-auto mb-12 flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4 sm:px-6">
          <h2 className="headline text-4xl md:text-6xl">
            掲示板で、
            <br />
            できること。
          </h2>
          <Link href="/board" className="text-[17px] text-link-on-dark hover:underline">
            掲示板で投稿を探す ›
          </Link>
        </div>

        <BoardUsesCarousel />
      </section>
    </main>
  );
}

