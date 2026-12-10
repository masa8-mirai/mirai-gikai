import { MusicHallPage } from "@/features/music-hall/server/components/music-hall-page";

export const metadata = {
  title: "市民音楽ホール特集 | みらい議会＠仙台市",
  description:
    "仙台市の音楽ホール等複合施設整備に関する議案・質問・経緯を、公式出典付きで時系列にまとめています。",
};

export default function Page() {
  return <MusicHallPage />;
}
