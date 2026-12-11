"use client";

import { useMemo, useState } from "react";
import { Container } from "@/components/layouts/container";
import { Button } from "@/components/ui/button";
import { questionEntries } from "../../shared/data";

const SESSIONS = [
  { no: 0, label: "全会期" },
  { no: 3, label: "第3回定例会" },
  { no: 2, label: "第2回定例会" },
  { no: 1, label: "第1回定例会" },
];
const TYPES = ["すべて", "代表質疑", "一般質問"];

export function QuestionsPage() {
  const [sessionNo, setSessionNo] = useState(3);
  const [type, setType] = useState("すべて");
  const [keyword, setKeyword] = useState("");

  const filtered = useMemo(() => {
    const kw = keyword.trim();
    return questionEntries.filter((e) => {
      if (sessionNo !== 0 && e.sessionNo !== sessionNo) return false;
      if (type !== "すべて" && e.type !== type) return false;
      if (!kw) return true;
      return (
        e.name.includes(kw) ||
        e.party.includes(kw) ||
        e.items.some((i) => i.includes(kw))
      );
    });
  }, [sessionNo, type, keyword]);

  const itemCount = filtered.reduce((s, e) => s + e.items.length, 0);

  return (
    <Container className="py-10">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h1 className="text-2xl font-bold text-primary-accent">
            代表質疑・一般質問
          </h1>
          <p className="text-[15px] leading-[28px] text-black">
            令和8年第1〜3回定例会の代表質疑・一般質問を、議員ごとにまとめています。出典は仙台市議会公式サイトの各会期「代表質疑・一般質問
            発言順序」ページと各日PDFのみです。答弁の要旨は議会だよりに主なものが掲載され、全文は公式会議録で公表されています。
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            {SESSIONS.map((s) => (
              <Button
                key={s.no}
                type="button"
                size="sm"
                variant={sessionNo === s.no ? "default" : "outline"}
                onClick={() => setSessionNo(s.no)}
              >
                {s.label}
              </Button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {TYPES.map((t) => (
              <Button
                key={t}
                type="button"
                size="sm"
                variant={type === t ? "default" : "outline"}
                onClick={() => setType(t)}
              >
                {t}
              </Button>
            ))}
            <input
              type="search"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="議員名・会派・キーワードで検索"
              className="min-w-0 flex-1 rounded-full border border-mirai-border bg-white px-4 py-1.5 text-sm text-black"
            />
          </div>
          <p className="text-sm text-mirai-text-secondary">
            {filtered.length}人・{itemCount}項目
          </p>
        </div>

        {filtered.length === 0 ? (
          <p className="text-[15px] text-black">条件に合う質問がありません。</p>
        ) : (
          <ul className="grid gap-4 md:grid-cols-2">
            {filtered.map((e) => (
              <li
                key={`${e.session}-${e.date}-${e.name}`}
                className="flex flex-col gap-2 rounded-2xl border border-mirai-border bg-white px-5 py-4"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-mirai-text-secondary">
                  <span>{e.session}</span>
                  <span>{e.date}</span>
                  <span className="rounded-full bg-mirai-surface-muted px-2 py-0.5">
                    {e.type}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-black">
                  {e.name}
                  <span className="ml-2 text-sm font-normal text-mirai-text-secondary">
                    {e.party}
                  </span>
                </h2>
                <ol className="list-decimal space-y-1 pl-5 text-[15px] leading-[24px] text-black">
                  {e.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Container>
  );
}
