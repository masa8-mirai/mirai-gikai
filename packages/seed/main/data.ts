import type { Database } from "@mirai-gikai/supabase";

type BillInsert = Database["public"]["Tables"]["bills"]["Insert"];
type MiraiStanceInsert =
  Database["public"]["Tables"]["mirai_stances"]["Insert"];
type TagInsert = Database["public"]["Tables"]["tags"]["Insert"];
type BillsTagsInsert = Database["public"]["Tables"]["bills_tags"]["Insert"];
type DietSessionInsert =
  Database["public"]["Tables"]["diet_sessions"]["Insert"];
type InterviewConfigInsert =
  Database["public"]["Tables"]["interview_configs"]["Insert"];
type InterviewQuestionInsert =
  Database["public"]["Tables"]["interview_questions"]["Insert"];
type InterviewSessionInsert =
  Database["public"]["Tables"]["interview_sessions"]["Insert"];
type InterviewMessageInsert =
  Database["public"]["Tables"]["interview_messages"]["Insert"];
type InterviewReportInsert =
  Database["public"]["Tables"]["interview_report"]["Insert"];

// 仙台市議会 会期データ
// 出典: 仙台市議会公式サイト (https://gikai.city.sendai.jp/)
export const dietSessions: DietSessionInsert[] = [
  {
    name: "令和8年第3回定例会（仙台市議会）",
    slug: "sendai-r8-3",
    shugiin_url:
      "https://gikai.city.sendai.jp/result/result/confe_2026/gian_r8_3.html",
    start_date: "2026-09-04",
    end_date: "2026-10-08",
    is_active: true,
  },
];

// タグデータ
export const tags: TagInsert[] = [
  {
    label: "決算・財政",
    description: "決算の認定、予算、税制など市の財政に関する議案",
    featured_priority: 1,
  },
  {
    label: "子育て・教育",
    description: "子育て支援、学校・教育施設に関する議案",
    featured_priority: 2,
  },
  {
    label: "健康・福祉",
    description: "医療、福祉、障がい者支援に関する議案",
    featured_priority: 3,
  },
  {
    label: "まちづくり・交通",
    description: "都市計画、道路、公共交通、景観に関する議案",
    featured_priority: 4,
  },
  {
    label: "防災・環境",
    description: "防災、消防、環境、廃棄物に関する議案",
    featured_priority: 5,
  },
];

// 仙台市議会 令和8年第3回定例会の議案メタデータ
// 件名・審議結果は仙台市議会公式サイト「会議結果」および「議案付託表」に基づく
export interface SendaiBillMeta {
  /** 議案番号ラベル（例: 第91号、意見書第10号） */
  numberLabel: string;
  /** 件名 */
  name: string;
  /** 審議結果（可決・認定・同意・否決など） */
  result: string;
  /** 結果の補足（会派別賛否など） */
  resultNote: string;
  /** 提出者区分（市長提出は cabinet、議員提出は member に対応付け） */
  proposalType: "cabinet" | "member";
  /** 関連タグのラベル */
  tagLabels: string[];
}

export const sendaiBillMeta: SendaiBillMeta[] = [
  { numberLabel: "第91号", name: "令和7年度仙台市一般会計・特別会計歳入歳出決算認定に関する件", result: "認定", resultNote: "一般会計分は賛否が分かれ、日本共産党仙台市議団・日本維新の会・心豊かな社会をつくる会・持続可能な地域をつくる会が反対", proposalType: "cabinet", tagLabels: ["決算・財政"] },
  { numberLabel: "第92号", name: "令和7年度仙台市下水道事業会計利益処分及び決算認定に関する件", result: "認定", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["決算・財政"] },
  { numberLabel: "第93号", name: "令和7年度仙台市自動車運送事業会計決算認定に関する件", result: "認定", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["決算・財政"] },
  { numberLabel: "第94号", name: "令和7年度仙台市高速鉄道事業会計決算認定に関する件", result: "認定", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["決算・財政"] },
  { numberLabel: "第95号", name: "令和7年度仙台市水道事業会計利益処分及び決算認定に関する件", result: "認定", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["決算・財政"] },
  { numberLabel: "第96号", name: "令和7年度仙台市ガス事業会計利益処分及び決算認定に関する件", result: "認定", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["決算・財政"] },
  { numberLabel: "第97号", name: "令和7年度仙台市病院事業会計決算認定に関する件", result: "認定", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["決算・財政", "健康・福祉"] },
  { numberLabel: "第98号", name: "令和8年度仙台市一般会計補正予算（第3号）", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["決算・財政"] },
  { numberLabel: "第99号", name: "令和8年度仙台市自動車運送事業会計補正予算（第1号）", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["決算・財政"] },
  { numberLabel: "第100号", name: "令和8年度仙台市水道事業会計補正予算（第1号）", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["決算・財政"] },
  { numberLabel: "第101号", name: "仙台国際探究ラボ条例", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["子育て・教育"] },
  { numberLabel: "第102号", name: "仙台市市税条例の一部を改正する条例", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: [] },
  { numberLabel: "第103号", name: "仙台市個人番号の利用に関する条例の一部を改正する条例", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: [] },
  { numberLabel: "第104号", name: "仙台市精神障害者社会復帰施設条例の一部を改正する条例", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["健康・福祉"] },
  { numberLabel: "第105号", name: "仙台市廃棄物の減量及び適正処理等に関する条例の一部を改正する条例", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["防災・環境"] },
  { numberLabel: "第106号", name: "仙台市損失補償契約に係る回収納付金を受け取る権利の放棄に関する条例の一部を改正する条例", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: [] },
  { numberLabel: "第107号", name: "杜の都の風土を育む景観条例の一部を改正する条例", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["まちづくり・交通"] },
  { numberLabel: "第108号", name: "仙台市特別用途地区建築条例の一部を改正する条例", result: "可決", resultNote: "日本維新の会が反対、他の会派は賛成", proposalType: "cabinet", tagLabels: ["まちづくり・交通"] },
  { numberLabel: "第109号", name: "仙台市消防関係手数料条例の一部を改正する条例", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["防災・環境"] },
  { numberLabel: "第110号", name: "工事請負契約の締結に関する件（仙台市七北田保育所・仙台市教育支援センター複合化増改築工事）", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["子育て・教育"] },
  { numberLabel: "第111号", name: "工事請負契約の締結に関する件（令和8年度仙台スタジアム大規模改修電気設備工事）", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["まちづくり・交通"] },
  { numberLabel: "第112号", name: "工事請負契約の締結に関する件（（市）高畑定義線（高畑工区）桟道橋設置工事（その13））", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["まちづくり・交通"] },
  { numberLabel: "第113号", name: "工事請負契約の締結に関する件（仙台市立八幡小学校校舎等増改築工事）", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["子育て・教育"] },
  { numberLabel: "第114号", name: "工事請負契約の締結に関する件（仙台市立八幡小学校校舎等増改築機械設備工事）", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["子育て・教育"] },
  { numberLabel: "第115号", name: "工事請負契約の締結に関する件（仙台市立長町小学校校舎等改築工事）", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["子育て・教育"] },
  { numberLabel: "第116号", name: "工事請負契約の締結に関する件（仙台市立長町小学校校舎等改築電気設備工事）", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["子育て・教育"] },
  { numberLabel: "第117号", name: "工事請負契約の締結に関する件（仙台市立福室小学校校舎等増改築工事）", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["子育て・教育"] },
  { numberLabel: "第118号", name: "工事請負契約の締結に関する件（仙台市立福室小学校屋内運動場増改築工事）", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["子育て・教育"] },
  { numberLabel: "第119号", name: "工事請負契約の締結に関する件（仙台市立北仙台小学校校舎等増改築工事）", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["子育て・教育"] },
  { numberLabel: "第120号", name: "工事請負契約の締結に関する件（仙台市立八木山南小学校校舎及び屋内運動場長寿命化改修工事）", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["子育て・教育"] },
  { numberLabel: "第121号", name: "工事請負契約の締結に関する件（仙台市立中野中学校校舎等長寿命化改修工事）", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["子育て・教育"] },
  { numberLabel: "第122号", name: "工事請負契約の締結に関する件の一部変更に関する件（（仮称）生出地域複合化公共施設新築工事）", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["まちづくり・交通"] },
  { numberLabel: "第123号", name: "工事委託契約の締結に関する件（東北貨物線宮城野・東仙台間銀杏架道橋改築工事）", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["まちづくり・交通"] },
  { numberLabel: "第124号", name: "財産の取得に関する件", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["決算・財政"] },
  { numberLabel: "第125号", name: "町の区域を新たに画する件", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["まちづくり・交通"] },
  { numberLabel: "第126号", name: "町の区域の変更に関する件", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["まちづくり・交通"] },
  { numberLabel: "第127号", name: "市道路線の認定及び廃止に関する件", result: "可決", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["まちづくり・交通"] },
  { numberLabel: "第128号", name: "教育委員会の委員の任命に関する件", result: "同意", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: [] },
  { numberLabel: "第129号", name: "人事委員会の委員の選任に関する件", result: "同意", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: [] },
  { numberLabel: "第130号", name: "固定資産評価審査委員会の委員の選任に関する件", result: "同意", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: [] },
  { numberLabel: "第131号", name: "人権擁護委員候補者の推薦に関する件", result: "異議ないものと決定", resultNote: "全会派賛成", proposalType: "cabinet", tagLabels: ["健康・福祉"] },
  { numberLabel: "意見書第10号", name: "意見書第10号 持続可能な地域公共交通の維持・確保に向けた支援の強化を求める件", result: "可決", resultNote: "全会派賛成", proposalType: "member", tagLabels: ["まちづくり・交通"] },
  { numberLabel: "意見書第11号", name: "意見書第11号 災害時における避難所環境の改善に向けた支援強化を求める件", result: "可決", resultNote: "全会派賛成", proposalType: "member", tagLabels: ["防災・環境"] },
  { numberLabel: "意見書第12号", name: "意見書第12号 非核三原則の堅持と「核兵器のない世界」の実現に向けた取組の推進を求める件", result: "可決", resultNote: "賛否が分かれた", proposalType: "member", tagLabels: [] },
  { numberLabel: "意見書第13号", name: "意見書第13号 我が国の安全保障の確保と「核兵器のない世界」に向けた現実的な取組を求める件", result: "否決", resultNote: "賛否が分かれた", proposalType: "member", tagLabels: [] },
  { numberLabel: "決議第2号", name: "決議第2号 米海兵隊員が強盗殺人容疑で逮捕された事件に対する抗議と再発防止を求める件", result: "可決", resultNote: "全会派賛成", proposalType: "member", tagLabels: [] },
  { numberLabel: "決議第3号", name: "決議第3号 「みやぎ企業立地奨励金」の見直しについての協議を求める件", result: "可決", resultNote: "せんだい自民・参政の会は反対5人・退席1人、他の会派は賛成", proposalType: "member", tagLabels: [] },
  {
    numberLabel: "質問",
    name: "代表質疑・一般質問（令和8年第3回定例会）",
    result: "実施",
    resultNote:
      "議案ではありません。本会議で行われた代表質疑（5人）・一般質問（28人）の記録です",
    proposalType: "member",
    tagLabels: [],
  },
];


// 議案データ（sendaiBillMeta から生成）
// 注: originating_house はスキーマ上必須のため "HR" を入れているが、
// 仙台市議会は一院制であり、この値に意味はない。
// status は審議結果に対応付けている（可決・認定・同意などは enacted、否決は rejected）。
export const bills: BillInsert[] = sendaiBillMeta.map((meta) => ({
  name: meta.name,
  originating_house: "HR" as const,
  status:
    meta.result === "否決"
      ? ("rejected" as const)
      : ("enacted" as const),
  status_note: `${meta.result}（${meta.resultNote}）`,
  submitted_date: "2026-09-04T09:00:00+09:00",
  publish_status: "published" as const,
  is_featured:
    meta.numberLabel === "第98号" || meta.numberLabel === "質問",
  proposal_type: meta.proposalType,
}));

// 議案とタグの関連付け
export function createBillsTags(
  insertedBills: { id: string; name: string }[],
  insertedTags: { id: string; label: string }[]
): Omit<BillsTagsInsert, "id" | "created_at">[] {
  const billsTags: Omit<BillsTagsInsert, "id" | "created_at">[] = [];

  for (const bill of insertedBills) {
    const meta = sendaiBillMeta.find((m) => m.name === bill.name);
    if (!meta) continue;
    for (const tagLabel of meta.tagLabels) {
      const tag = insertedTags.find((t) => t.label === tagLabel);
      if (tag) {
        billsTags.push({
          bill_id: bill.id,
          tag_id: tag.id,
        });
      }
    }
  }

  return billsTags;
}

// 賛否が分かれた議案について、仙台市議会公式サイト「会議結果」に掲載された
// 会派別賛否を事実として記録する（特定の立場の表明ではない）
const miraiStancesByBillName: Record<
  string,
  Omit<MiraiStanceInsert, "bill_id">
> = {
  "令和7年度仙台市一般会計・特別会計歳入歳出決算認定に関する件": {
    type: "neutral",
    comment: `令和7年度決算は認定されました。一般会計分の採決では会派により賛否が分かれました。

賛成: 自由民主党、公明党仙台市議団、市民フォーラム仙台、せんだい自民・参政の会、立憲民主党仙台、新政SENDAI、市民の会、自由民主党フォーラム
反対: 日本共産党仙台市議団、日本維新の会、心豊かな社会をつくる会、持続可能な地域をつくる会

（出典: 仙台市議会公式サイト「令和8年 第3回定例会 会議結果」）`,
  },
  "仙台市特別用途地区建築条例の一部を改正する条例": {
    type: "neutral",
    comment: `この条例改正案は可決されました。採決では日本維新の会が反対し、他の会派は賛成しました。

（出典: 仙台市議会公式サイト「令和8年 第3回定例会 会議結果」）`,
  },
  "意見書第12号 非核三原則の堅持と「核兵器のない世界」の実現に向けた取組の推進を求める件": {
    type: "neutral",
    comment: `意見書第12号は可決されました。採決では会派により賛否が分かれました。

賛成: 公明党仙台市議団、日本共産党仙台市議団、立憲民主党仙台、市民の会、持続可能な地域をつくる会、市民フォーラム仙台（賛成8人・反対1人）
反対: 自由民主党、せんだい自民・参政の会、新政SENDAI、日本維新の会、心豊かな社会をつくる会、自由民主党フォーラム

（出典: 仙台市議会公式サイト「令和8年 第3回定例会 会議結果」）`,
  },
  "意見書第13号 我が国の安全保障の確保と「核兵器のない世界」に向けた現実的な取組を求める件": {
    type: "neutral",
    comment: `意見書第13号は否決されました。採決では会派により賛否が分かれました。

賛成: 自由民主党、せんだい自民・参政の会、新政SENDAI、日本維新の会、心豊かな社会をつくる会、自由民主党フォーラム、市民フォーラム仙台（賛成1人・反対8人）
反対: 公明党仙台市議団、日本共産党仙台市議団、立憲民主党仙台、持続可能な地域をつくる会
退席: 市民の会

（出典: 仙台市議会公式サイト「令和8年 第3回定例会 会議結果」）`,
  },
  "決議第3号 「みやぎ企業立地奨励金」の見直しについての協議を求める件": {
    type: "neutral",
    comment: `決議第3号は可決されました。採決では、せんだい自民・参政の会が反対5人・退席1人、他の会派は賛成しました。

（出典: 仙台市議会公式サイト「令和8年 第3回定例会 会議結果」）`,
  },
};

export function createMiraiStances(
  insertedBills: { id: string; name: string }[]
): MiraiStanceInsert[] {
  const stances: MiraiStanceInsert[] = [];
  for (const bill of insertedBills) {
    const stance = miraiStancesByBillName[bill.name];
    if (stance) {
      stances.push({ ...stance, bill_id: bill.id });
    }
  }
  return stances;
}

// インタビュー設定を作成（最初の法案用）
export function createInterviewConfig(
  insertedBills: { id: string; name: string }[]
): Omit<InterviewConfigInsert, "id" | "created_at" | "updated_at"> | null {
  const targetBill = insertedBills[0];
  if (!targetBill) return null;

  return {
    bill_id: targetBill.id,
    name: "デフォルト設定",
    status: "public",
    themes: ["賛否", "理由"],
  };
}

// インタビュー質問を作成
export function createInterviewQuestions(
  interviewConfigId: string
): Omit<InterviewQuestionInsert, "id" | "created_at" | "updated_at">[] {
  return [
    {
      interview_config_id: interviewConfigId,
      question: "この法案に賛成ですか？反対ですか？",
      follow_up_guide: "ユーザーの立場を明確にしてください。",
      quick_replies: ["賛成", "反対", "どちらでもない"],
      question_order: 1,
    },
    {
      interview_config_id: interviewConfigId,
      question: "その理由を教えてください。",
      follow_up_guide: "具体的な理由を引き出してください。",
      quick_replies: null,
      question_order: 2,
    },
  ];
}

// インタビューセッションを作成（5パターン × 20回 = 100件）
export function createInterviewSessions(
  interviewConfigId: string
): Omit<InterviewSessionInsert, "id" | "created_at" | "updated_at">[] {
  const now = new Date();
  const sessions: Omit<
    InterviewSessionInsert,
    "id" | "created_at" | "updated_at"
  >[] = [];

  // 20回ループして100件作成
  for (let i = 0; i < 20; i++) {
    const baseOffset = i * 86400000 * 3; // 3日ずつずらす

    // パターン1: 完了 + レポートあり（賛成）
    sessions.push({
      interview_config_id: interviewConfigId,
      user_id: `00000000-0000-0000-0000-${String(i * 5 + 1).padStart(12, "0")}`,
      started_at: new Date(now.getTime() - baseOffset - 3600000).toISOString(),
      completed_at: new Date(
        now.getTime() - baseOffset - 3000000
      ).toISOString(),
    });

    // パターン2: 完了 + レポートあり（反対）
    sessions.push({
      interview_config_id: interviewConfigId,
      user_id: `00000000-0000-0000-0000-${String(i * 5 + 2).padStart(12, "0")}`,
      started_at: new Date(now.getTime() - baseOffset - 7200000).toISOString(),
      completed_at: new Date(
        now.getTime() - baseOffset - 6600000
      ).toISOString(),
    });

    // パターン3: 完了 + レポートあり（中立）
    sessions.push({
      interview_config_id: interviewConfigId,
      user_id: `00000000-0000-0000-0000-${String(i * 5 + 3).padStart(12, "0")}`,
      started_at: new Date(now.getTime() - baseOffset - 10800000).toISOString(),
      completed_at: new Date(
        now.getTime() - baseOffset - 10200000
      ).toISOString(),
    });

    // パターン4: 完了したけどレポート未作成
    sessions.push({
      interview_config_id: interviewConfigId,
      user_id: `00000000-0000-0000-0000-${String(i * 5 + 4).padStart(12, "0")}`,
      started_at: new Date(now.getTime() - baseOffset - 14400000).toISOString(),
      completed_at: new Date(
        now.getTime() - baseOffset - 13800000
      ).toISOString(),
    });

    // パターン5: 進行中（未完了、レポートなし）
    sessions.push({
      interview_config_id: interviewConfigId,
      user_id: `00000000-0000-0000-0000-${String(i * 5 + 5).padStart(12, "0")}`,
      started_at: new Date(now.getTime() - baseOffset - 1800000).toISOString(),
      completed_at: null,
    });
  }

  return sessions;
}

// インタビューメッセージを作成（5パターンをループ）
export function createInterviewMessages(
  sessionIds: string[]
): Omit<InterviewMessageInsert, "id" | "created_at">[] {
  const conversations = [
    // パターン1: 賛成（完了 + レポートあり）
    [
      { role: "assistant" as const, content: "この法案に賛成ですか？反対ですか？" },
      { role: "user" as const, content: "賛成です" },
      { role: "assistant" as const, content: "その理由を教えてください。" },
      { role: "user" as const, content: "なぜなら賛成だからです。国民のためになると思います。" },
      { role: "assistant" as const, content: "ありがとうございました。ご意見を承りました。" },
    ],
    // パターン2: 反対（完了 + レポートあり）
    [
      { role: "assistant" as const, content: "この法案に賛成ですか？反対ですか？" },
      { role: "user" as const, content: "反対です" },
      { role: "assistant" as const, content: "その理由を教えてください。" },
      { role: "user" as const, content: "財源が不明確だと思います。" },
      { role: "assistant" as const, content: "ありがとうございました。ご意見を承りました。" },
    ],
    // パターン3: どちらでもない（完了 + レポートあり）
    [
      { role: "assistant" as const, content: "この法案に賛成ですか？反対ですか？" },
      { role: "user" as const, content: "どちらでもないです" },
      { role: "assistant" as const, content: "その理由を教えてください。" },
      { role: "user" as const, content: "もっと情報が必要だと思います。" },
      { role: "assistant" as const, content: "ありがとうございました。ご意見を承りました。" },
    ],
    // パターン4: 完了したけどレポート未作成
    [
      { role: "assistant" as const, content: "この法案に賛成ですか？反対ですか？" },
      { role: "user" as const, content: "賛成です" },
      { role: "assistant" as const, content: "その理由を教えてください。" },
      { role: "user" as const, content: "良い法案だと思います。" },
      { role: "assistant" as const, content: "ありがとうございました。ご意見を承りました。" },
    ],
    // パターン5: 進行中（途中で離脱）
    [
      { role: "assistant" as const, content: "この法案に賛成ですか？反対ですか？" },
      { role: "user" as const, content: "うーん、ちょっと考えさせてください" },
    ],
  ];

  const messages: Omit<InterviewMessageInsert, "id" | "created_at">[] = [];

  sessionIds.forEach((sessionId, sessionIndex) => {
    // 5パターンをループ
    const patternIndex = sessionIndex % 5;
    const conversation = conversations[patternIndex];
    conversation.forEach((msg) => {
      messages.push({
        interview_session_id: sessionId,
        role: msg.role,
        content: msg.content,
      });
    });
  });

  return messages;
}

// インタビューレポートを作成（パターン1,2,3のみ = 5の倍数で0,1,2番目）
export function createInterviewReports(
  sessionIds: string[]
): Omit<InterviewReportInsert, "id" | "created_at" | "updated_at">[] {
  const reportTemplates = [
    {
      stance: "for" as const,
      summary:
        "この法案は国民生活の安定に寄与する重要な施策であり、賛成の立場をとる。特に物価高騰に苦しむ家庭への経済的支援効果が大きく、社会保障の充実と合わせて早期の成立を望む。",
      role: "general_citizen" as const,
      role_title: "一般市民",
      role_description: "法案の内容に賛同する市民",
      opinions: [{ title: "賛成理由", content: "国民のためになる" }],
    },
    {
      stance: "against" as const,
      summary:
        "財源の確保が不透明であり、将来世代への負担増大が懸念されるため反対の立場をとる。歳出削減や他の財源確保策を十分に検討した上で、持続可能な制度設計を行うべきだと考える。",
      role: "work_related" as const,
      role_title: "会社員",
      role_description: "財政面を懸念する市民",
      opinions: [{ title: "反対理由", content: "財源が不明確" }],
    },
    {
      stance: "neutral" as const,
      summary:
        "現時点では法案の効果と副作用について十分な情報が開示されておらず、賛否を判断するには時期尚早と考える。特に地方経済への影響や長期的な財政見通しについてより詳細な分析が必要。",
      role: "subject_expert" as const,
      role_title: "専門家",
      role_description: "慎重な判断を求める市民",
      opinions: [{ title: "態度保留理由", content: "情報不足" }],
    },
  ];

  const reports: Omit<
    InterviewReportInsert,
    "id" | "created_at" | "updated_at"
  >[] = [];

  // パターン1,2,3（5の倍数で0,1,2番目）のみレポートを作成
  // パターン4: 完了したけどレポート未作成
  // パターン5: 進行中（レポートなし）
  sessionIds.forEach((sessionId, index) => {
    const patternIndex = index % 5;
    if (patternIndex < 3) {
      const loopIndex = Math.floor(index / 5);
      reports.push({
        interview_session_id: sessionId,
        ...reportTemplates[patternIndex],
        is_public_by_user: loopIndex < 5, // 最初の5件は公開
        is_public_by_admin: loopIndex < 3, // 最初の3ループ分は管理者承認済み
      });
    }
  });

  return reports;
}

// デモ用の固定ID
export const DEMO_SESSION_ID = "00000000-0000-0000-0000-000000000001";
export const DEMO_REPORT_ID = "00000000-0000-0000-0000-000000000001";

// 4種類のロールを確認するためのデモ用ID
export const DEMO_SESSION_ID_WORK = "00000000-0000-0000-0000-000000000002";
export const DEMO_SESSION_ID_DAILY = "00000000-0000-0000-0000-000000000003";
export const DEMO_SESSION_ID_CITIZEN = "00000000-0000-0000-0000-000000000004";
export const DEMO_REPORT_ID_WORK = "00000000-0000-0000-0000-000000000002";
export const DEMO_REPORT_ID_DAILY = "00000000-0000-0000-0000-000000000003";
export const DEMO_REPORT_ID_CITIZEN = "00000000-0000-0000-0000-000000000004";

// デモ用のインタビューセッション（公開、固定ID）
export function createDemoSession(
  interviewConfigId: string
): InterviewSessionInsert {
  const now = new Date();
  return {
    id: DEMO_SESSION_ID,
    interview_config_id: interviewConfigId,
    user_id: "00000000-0000-0000-0000-000000000000",
    started_at: new Date(now.getTime() - 3600000).toISOString(),
    completed_at: new Date(now.getTime() - 3000000).toISOString(),
  };
}

// デモ用のインタビューメッセージ
export function createDemoMessages(): Omit<
  InterviewMessageInsert,
  "id" | "created_at"
>[] {
  return [
    {
      interview_session_id: DEMO_SESSION_ID,
      role: "assistant",
      content:
        "こんにちは！本日はインタビューにご協力いただきありがとうございます。\n\nチームみらいは今後1年で達成することをまとめた「1年プラン」を策定しようとしています。今後のチームみらいに期待する内容や、アイデア、意見について率直なご意見をお聞かせください。今後、チームみらいはどのようなことを達成してゆくと良いと思いますか？",
    },
    {
      interview_session_id: DEMO_SESSION_ID,
      role: "user",
      content: "国会や省庁デジタル化や、ムダの削減を達成して欲しい",
    },
    {
      interview_session_id: DEMO_SESSION_ID,
      role: "assistant",
      content:
        "なるほど。省庁のレスポンス速度の向上と、官僚の長時間労働の削減を通じて、より優秀な人材が官僚志望になる好循環を期待されているということですね。とても重要な指摘だと思います。\n\nそうした官僚の働き方改革や人材確保という視点から見たとき、チームみらいの100日プランで実現した「みらい議会」や「みらいまるみえ政治資金」といった取り組みは、今のあなたの期待にどの程度応えていると評価されますか？",
    },
    {
      interview_session_id: DEMO_SESSION_ID,
      role: "user",
      content:
        "省庁のレスポンスの速さや、官僚の長時間労働が削減され、よりよい人材が官僚になっていく事を期待しています。",
    },
    {
      interview_session_id: DEMO_SESSION_ID,
      role: "assistant",
      content: "ありがとうございました。ご意見を承りました。",
    },
  ];
}

// デモ用のインタビューレポート（固定ID）
export function createDemoReport(): InterviewReportInsert {
  return {
    id: DEMO_REPORT_ID,
    interview_session_id: DEMO_SESSION_ID,
    stance: "neutral",
    summary:
      "デジタル化推進による省庁の業務効率化や官僚の働き方改革には期待するが、システム移行時の混乱や中小フォワーダーへの対応コスト増大について懸念も大きい。慎重な段階的導入を求める。",
    role: "subject_expert",
    role_title: "フォワーダー",
    role_description:
      "中国航路担当のフォワーダー実務者\n業界経験20年\n船荷証券（B/L）手続きに日常的に関与",
    opinions: [
      {
        title: "国会や省庁デジタル化や、ムダの削減を達成して欲しい",
        content:
          "省庁のレスポンスの速さや、官僚の長時間労働が削減され、よりよい人材が官僚になっていく事を期待している。",
      },
    ],
    is_public_by_user: true,
    is_public_by_admin: true,
  };
}

// 追加のデモ用セッション（3種類のロール確認用）
export function createAdditionalDemoSessions(
  interviewConfigId: string
): InterviewSessionInsert[] {
  const now = new Date();
  return [
    {
      id: DEMO_SESSION_ID_WORK,
      interview_config_id: interviewConfigId,
      user_id: "00000000-0000-0000-0000-000000000010",
      started_at: new Date(now.getTime() - 7200000).toISOString(),
      completed_at: new Date(now.getTime() - 6600000).toISOString(),
    },
    {
      id: DEMO_SESSION_ID_DAILY,
      interview_config_id: interviewConfigId,
      user_id: "00000000-0000-0000-0000-000000000011",
      started_at: new Date(now.getTime() - 10800000).toISOString(),
      completed_at: new Date(now.getTime() - 10200000).toISOString(),
    },
    {
      id: DEMO_SESSION_ID_CITIZEN,
      interview_config_id: interviewConfigId,
      user_id: "00000000-0000-0000-0000-000000000012",
      started_at: new Date(now.getTime() - 14400000).toISOString(),
      completed_at: new Date(now.getTime() - 10200000).toISOString(),
    },
  ];
}

// 追加のデモ用メッセージ（3種類のロール確認用）
export function createAdditionalDemoMessages(): Omit<
  InterviewMessageInsert,
  "id" | "created_at"
>[] {
  return [
    // work_related セッション用
    {
      interview_session_id: DEMO_SESSION_ID_WORK,
      role: "assistant",
      content: "こんにちは！本日はインタビューにご協力いただきありがとうございます。",
    },
    {
      interview_session_id: DEMO_SESSION_ID_WORK,
      role: "user",
      content: "ガソリン価格の高騰で物流コストが上がっています。この法案には賛成です。",
    },
    {
      interview_session_id: DEMO_SESSION_ID_WORK,
      role: "assistant",
      content: "物流業界で働かれている立場からのご意見ですね。具体的にどのような影響がありますか？",
    },
    {
      interview_session_id: DEMO_SESSION_ID_WORK,
      role: "user",
      content: "運送会社を経営していますが、燃料費が経営を圧迫しています。暫定税率廃止で少しでも負担が減れば助かります。",
    },
    {
      interview_session_id: DEMO_SESSION_ID_WORK,
      role: "assistant",
      content: "ありがとうございました。ご意見を承りました。",
    },
    // daily_life_affected セッション用
    {
      interview_session_id: DEMO_SESSION_ID_DAILY,
      role: "assistant",
      content: "こんにちは！本日はインタビューにご協力いただきありがとうございます。",
    },
    {
      interview_session_id: DEMO_SESSION_ID_DAILY,
      role: "user",
      content: "地方在住で車が生活必需品なので、ガソリン代が下がるのは嬉しいです。",
    },
    {
      interview_session_id: DEMO_SESSION_ID_DAILY,
      role: "assistant",
      content: "生活への影響が大きいとのことですね。どのような場面で車を使われますか？",
    },
    {
      interview_session_id: DEMO_SESSION_ID_DAILY,
      role: "user",
      content: "通勤や買い物、子供の送り迎えなど、毎日使っています。公共交通機関がほとんどない地域なので。",
    },
    {
      interview_session_id: DEMO_SESSION_ID_DAILY,
      role: "assistant",
      content: "ありがとうございました。ご意見を承りました。",
    },
    // general_citizen セッション用
    {
      interview_session_id: DEMO_SESSION_ID_CITIZEN,
      role: "assistant",
      content: "こんにちは！本日はインタビューにご協力いただきありがとうございます。",
    },
    {
      interview_session_id: DEMO_SESSION_ID_CITIZEN,
      role: "user",
      content: "環境問題も気になりますが、今の物価高を考えると減税は必要だと思います。",
    },
    {
      interview_session_id: DEMO_SESSION_ID_CITIZEN,
      role: "assistant",
      content: "環境と経済のバランスを考えていらっしゃるのですね。どのような点が気になりますか？",
    },
    {
      interview_session_id: DEMO_SESSION_ID_CITIZEN,
      role: "user",
      content: "ガソリン車から電気自動車への移行も進めつつ、当面の生活支援として減税があってもいいと思います。",
    },
    {
      interview_session_id: DEMO_SESSION_ID_CITIZEN,
      role: "assistant",
      content: "ありがとうございました。ご意見を承りました。",
    },
  ];
}

// 追加のデモ用レポート（3種類のロール確認用）
export function createAdditionalDemoReports(): InterviewReportInsert[] {
  return [
    {
      id: DEMO_REPORT_ID_WORK,
      interview_session_id: DEMO_SESSION_ID_WORK,
      stance: "for",
      summary:
        "燃料費高騰が運送業界の経営を直撃しており、暫定税率の廃止による物流コスト削減は急務。トラック1台あたりの年間燃料費が数十万円単位で変わるため、経営の持続可能性に直結する重要な施策だ。",
      role: "work_related",
      role_title: "運送会社経営者",
      role_description:
        "運送会社経営者\n従業員50名規模\n燃料費高騰の影響を直接受けている",
      opinions: [
        {
          title: "燃料費が経営を圧迫している",
          content:
            "運送会社を経営しているが、燃料費が経営を圧迫している。暫定税率廃止で少しでも負担が減れば助かる。",
        },
      ],
      is_public_by_user: true,
      is_public_by_admin: true,
    },
    {
      id: DEMO_REPORT_ID_DAILY,
      interview_session_id: DEMO_SESSION_ID_DAILY,
      stance: "for",
      summary:
        "公共交通機関がほぼない地方では車は唯一の移動手段であり、ガソリン代の軽減は生活に直結する問題。子育て世帯として送迎や買い物で毎日車を使うため、家計への負担軽減を強く望んでいる。",
      role: "daily_life_affected",
      role_title: "主婦",
      role_description:
        "地方在住の主婦\n車が唯一の移動手段\n子育て中で送り迎えに車を使用",
      opinions: [
        {
          title: "車が生活必需品",
          content:
            "通勤や買い物、子供の送り迎えなど毎日車を使っている。公共交通機関がほとんどない地域なのでガソリン代が下がると助かる。",
        },
      ],
      is_public_by_user: true,
      is_public_by_admin: true,
    },
    {
      id: DEMO_REPORT_ID_CITIZEN,
      interview_session_id: DEMO_SESSION_ID_CITIZEN,
      stance: "neutral",
      summary:
        "ガソリン税減税は短期的な家計支援になるが、環境負荷の観点からは化石燃料への依存を長引かせる可能性もある。EV普及支援策と組み合わせた総合的なエネルギー政策として検討すべきだと考える。",
      role: "general_citizen",
      role_title: "会社員",
      role_description: "会社員\n環境問題に関心あり\n電気自動車への乗り換えを検討中",
      opinions: [
        {
          title: "環境と経済のバランス",
          content:
            "ガソリン車から電気自動車への移行も進めつつ、当面の生活支援として減税があってもいいと考える。",
        },
      ],
      is_public_by_user: true,
      is_public_by_admin: true,
    },
  ];
}
