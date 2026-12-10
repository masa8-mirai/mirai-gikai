import { Container } from "@/components/layouts/container";
import { musicHallEntries } from "../../shared/data";

export function MusicHallPage() {
  return (
    <Container className="py-10">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <h1 className="text-2xl font-bold text-primary-accent">
            市民音楽ホール特集
          </h1>
          <p className="text-[15px] leading-[28px] text-black">
            仙台市の音楽ホール等複合施設整備について、関係する議案・議会での質問・経緯を時系列でまとめています。出典は仙台市・仙台市議会の公式サイトのみで、各項目に出典リンクを付けています。
          </p>
        </div>
        <ol className="flex flex-col gap-6">
          {musicHallEntries.map((entry) => (
            <li
              key={`${entry.period}-${entry.title}`}
              className="flex flex-col gap-2 rounded-2xl border border-mirai-border bg-white px-5 py-4"
            >
              <span className="text-xs font-bold text-mirai-text-secondary">
                {entry.period}
              </span>
              <h2 className="text-lg font-bold text-black">{entry.title}</h2>
              <p className="whitespace-pre-line text-[15px] leading-[28px] text-black">
                {entry.body}
              </p>
              <a
                href={entry.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-bold text-primary-accent underline"
              >
                出典: {entry.sourceLabel}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </Container>
  );
}
