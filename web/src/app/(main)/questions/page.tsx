import { QuestionsPage } from "@/features/questions/client/components/questions-page";

export const metadata = {
  title: "代表質疑・一般質問 | みらい議会＠仙台市",
  description:
    "令和8年第1〜3回定例会の代表質疑・一般質問を議員ごとにまとめています。出典は仙台市議会公式サイトのみです。",
};

export default function Page() {
  return <QuestionsPage />;
}
