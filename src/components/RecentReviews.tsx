"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type ReviewPreview = {
  id: string;
  course_name: string;
  grade: string | null;
  professor: string;
  difficulty: string;
  workload: string;
  comment: string;
  created_at: string | null;
};

const PREVIEW_COUNT = 3;

const DIFFICULTY_LEVEL: Record<string, number> = {
  易しい: 1,
  普通: 2,
  難しい: 3,
};

const WORKLOAD_LEVEL: Record<string, number> = {
  非常に少ない: 1,
  少ない: 2,
  普通: 3,
  多い: 4,
  非常に多い: 5,
};

function LevelMeter({ level, max }: { level: number; max: number }) {
  const high = level >= max || (max === 5 && level >= 4);
  const fillClass = high ? "bg-action" : level <= 1 ? "bg-ink/40" : "bg-ink/75";

  return (
    <div aria-hidden="true" className="mx-auto mt-2.5 flex items-center justify-center gap-1">
      {Array.from({ length: max }, (_, i) => (
        <span
          key={i}
          className={`h-1.5 rounded-full transition-colors ${max === 3 ? "w-5" : "w-3.5"} ${
            i < level ? fillClass : "bg-black/10"
          }`}
        />
      ))}
    </div>
  );
}

export default function RecentReviews() {
  const [reviews, setReviews] = useState<ReviewPreview[]>([]);
  const [helpfulCounts, setHelpfulCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchReviews() {
      try {
        const { data, error } = await supabase
          .from("reviews")
          .select(
            "id, course_name, grade, professor, difficulty, workload, comment, created_at",
          )
          .order("created_at", { ascending: false })
          .limit(PREVIEW_COUNT);

        if (error) throw error;
        if (!active) return;

        const latest = data ?? [];
        setReviews(latest);

        // 「参考になった」の件数（取得できなくてもプレビューは表示する）
        if (latest.length > 0) {
          const { data: helpfuls } = await supabase
            .from("review_helpfuls")
            .select("review_id")
            .in(
              "review_id",
              latest.map((review) => review.id),
            );

          if (active && helpfuls) {
            const counts: Record<string, number> = {};
            for (const row of helpfuls) {
              const reviewId = String(row.review_id);
              counts[reviewId] = (counts[reviewId] ?? 0) + 1;
            }
            setHelpfulCounts(counts);
          }
        }
      } catch (e) {
        console.error("授業評価の取得に失敗しました", e);
        if (active) setError("授業評価を読み込めませんでした。");
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchReviews();

    return () => {
      active = false;
    };
  }, []);

  // 読み込み中・エラー・評価なしのときは、白い面に一言だけ出す
  if (loading || error || reviews.length === 0) {
    return (
      <div className="rounded-[28px] bg-white px-8 py-16 text-center">
        <p className={`text-lg ${error ? "text-red-600" : "text-subtle"}`}>
          {error || (loading ? "読み込み中…" : "まだ授業評価はありません。")}
        </p>
        {!loading && !error && (
          <Link href="/reviews" className="mt-3 inline-block text-[17px] text-action hover:underline">
            授業評価を書く ›
          </Link>
        )}
      </div>
    );
  }

  return (
    // 製品の比較表のように、1枚の白い面を細い線で列に区切る
    <div className="grid overflow-hidden rounded-[28px] bg-white md:grid-cols-3 md:divide-x md:divide-black/10 max-md:divide-y max-md:divide-black/10">
      {reviews.map((review) => {
        const diffLevel = DIFFICULTY_LEVEL[review.difficulty] ?? 0;
        const workLevel = WORKLOAD_LEVEL[review.workload] ?? 0;
        const diffHigh = diffLevel === 3;
        const workHigh = workLevel >= 4;

        return (
          <Link
            key={review.id}
            href="/reviews"
            className="group flex flex-col items-center px-7 py-10 text-center transition hover:bg-mist/50 md:px-8 md:py-11"
          >
            <p className="rounded-full bg-mist px-3 py-0.5 text-xs font-medium text-subtle">
              {review.grade || "\u00a0"}
            </p>
            <div className="mt-3 flex items-center justify-center md:min-h-[2.4lh]">
              <h3 className="headline line-clamp-2 text-[20px] leading-[1.3]">
                {review.course_name}
              </h3>
            </div>
            <p className="mt-1.5 text-sm text-subtle">{review.professor}</p>

            {/* 難易度と負担を、ひと目で比較できるバーつきで表示 */}
            <dl className="my-7 w-full space-y-5">
              <div>
                <dt className="text-xs text-subtle">難易度</dt>
                <dd className={`mt-1 text-2xl font-semibold tracking-tight ${diffHigh ? "text-action" : "text-ink"}`}>
                  {review.difficulty}
                </dd>
                {diffLevel > 0 && <LevelMeter level={diffLevel} max={3} />}
              </div>
              <div className="mx-auto h-px w-10 bg-black/10" />
              <div>
                <dt className="text-xs text-subtle">負担</dt>
                <dd className={`mt-1 text-2xl font-semibold tracking-tight ${workHigh ? "text-action" : "text-ink"}`}>
                  {review.workload}
                </dd>
                {workLevel > 0 && <LevelMeter level={workLevel} max={5} />}
              </div>
            </dl>

            <p className="line-clamp-3 text-[15px] leading-relaxed text-ink/75">「{review.comment}」</p>

            <p className="mt-auto pt-7 text-sm text-subtle">
              参考になった {helpfulCounts[review.id] ?? 0}
            </p>
            <span className="mt-1.5 text-[15px] font-medium text-action group-hover:underline">読む ›</span>
          </Link>
        );
      })}
    </div>
  );
}

