/**
 * 市民音楽ホール特集の時系列データ。
 * 出典は仙台市・仙台市議会の公式サイトのみ。確認できない数字は載せない。
 * 公式名称は「音楽ホール・中心部震災メモリアル拠点複合施設」または
 * 「（仮称）国際センター駅北地区複合施設」で、「市民音楽ホール」は
 * 正式名称として確認できていない。正式名称は設置条例の段階で決定予定。
 */
export interface MusicHallEntry {
  /** 表示用の時期（例: 令和8年第2回定例会） */
  period: string;
  title: string;
  body: string;
  /** 公式出典URL */
  sourceUrl: string;
  sourceLabel: string;
}

export const musicHallEntries: MusicHallEntry[] = [
  {
    period: "平成4年・平成8年",
    title: "音楽堂の構想・計画",
    body: "平成4年に「（仮称）仙台市音楽堂基本構想」、平成8年に「（仮称）仙台市音楽堂基本計画」を策定したが、整備実現には至らなかった。",
    sourceUrl:
      "https://www.city.sendai.jp/aobayamaeria/hukugoushisetsu/seibi/kentoukeika.html",
    sourceLabel: "仙台市公式サイト（検討経過）",
  },
  {
    period: "平成29年11月〜平成31年3月",
    title: "音楽ホール検討懇話会",
    body: "平成29年11月に「仙台市音楽ホール検討懇話会」を設置し、平成31年3月に報告書が提出された。",
    sourceUrl:
      "https://www.city.sendai.jp/aobayamaeria/hukugoushisetsu/kentou/documents/sankou1_konwakai0907_1.pdf",
    sourceLabel: "仙台市公式サイト（懇話会報告書）",
  },
  {
    period: "令和2年",
    title: "需要想定調査",
    body: "市内ホール施設の体系整理と音楽ホール需要想定調査を実施。需要調査では、音楽ホール大ホールの想定利用日数は自主事業などを含め273日とされた。",
    sourceUrl:
      "https://www.city.sendai.jp/aobayamaeria/hukugoushisetsu/kentou/juyouchousa.html",
    sourceLabel: "仙台市公式サイト（需要調査）",
  },
  {
    period: "令和4年1月27日",
    title: "複合整備の方針を表明",
    body: "音楽ホールと中心部震災メモリアル拠点を、せんだい青葉山交流広場へ複合整備する方針を表明。当時の想定は大ホール2,000席規模、小ホール300〜500席、延床面積27,000〜30,000平方メートル（駐車場面積を除く）。令和4年度当初予算案には音楽ホール基本構想策定費22,614千円、中心部震災メモリアル拠点基本構想策定費3,049千円を計上すると発表した。",
    sourceUrl:
      "https://www.city.sendai.jp/sesakukoho/gaiyo/shichoshitsu/kaiken/2022/01/27ongaku2.html",
    sourceLabel: "仙台市公式サイト（市長記者会見）",
  },
  {
    period: "令和4年第1回定例会",
    title: "令和4年度一般会計予算を可決",
    body: "第15号議案「令和4年度仙台市一般会計予算」は可決された。市は同予算案に音楽ホール基本構想策定費等を計上すると発表していた。",
    sourceUrl:
      "https://gikai.city.sendai.jp/result/result/confe_2022/gian_r4_1.html",
    sourceLabel: "仙台市議会公式サイト（会議結果）",
  },
  {
    period: "令和5年7月11日",
    title: "基本構想を策定（約340億〜350億円）",
    body: "「（仮称）国際センター駅北地区複合施設基本構想」を策定。整備予定地はせんだい青葉山交流広場（青葉区青葉山2番1、2番4、2番5）。事業費は建設工事費（施設内駐車場を除く）と設計費・施工監理費の合計で約340億〜350億円と試算され、施設内駐車場・音響設計費・備品購入費・外構工事費・調査費などは別途検討が必要とされた。分離発注方式を仮定した場合、令和13年度中の竣工・開館が見込まれるとされた。",
    sourceUrl:
      "https://www.city.sendai.jp/sesakukoho/gaiyo/shichoshitsu/kaiken/2023/07/11kihonkousou2.html",
    sourceLabel: "仙台市公式サイト（市長記者会見）",
  },
  {
    period: "令和6年5月7日",
    title: "基本計画を策定（約350億円）",
    body: "「（仮称）国際センター駅北地区複合施設基本計画」を策定。事業費は建設工事費と設計費・施工監理費の合計で約350億円とされ、施設内駐車場整備費・音響設計費・備品購入費・外構工事費・調査費・その他の関連費用は別途検討が必要とされた。大ホールは2,000席規模でコンサートホール形式とプロセニアム劇場形式に転換可能、小ホールは350席程度、想定延床面積は最大32,000平方メートル程度（施設内駐車場面積は算定せず）。",
    sourceUrl:
      "https://www.city.sendai.jp/sesakukoho/gaiyo/shichoshitsu/kaiken/2024/05/07hukugousisetu2.html",
    sourceLabel: "仙台市公式サイト（市長記者会見）",
  },
  {
    period: "令和6年9月〜11月",
    title: "基本設計者を選定",
    body: "公募型プロポーザルにより株式会社藤本壮介建築設計事務所を基本設計者として選定。令和6年11月に基本設計業務委託契約を締結し、基本設計に着手した。",
    sourceUrl:
      "https://www.city.sendai.jp/bunkashinko/keikaku/documents/r6zisseki.pdf",
    sourceLabel: "仙台市公式サイト（実績資料）",
  },
  {
    period: "令和7年11月18日",
    title: "基本設計（中間案）を公表（建設工事費548億円程度）",
    body: "基本設計（中間案）を公表。地下2階・地上4階、建築面積約10,500平方メートル、延床面積約27,400平方メートル。建設工事費の見込みは548億円程度で、基本設計時点（令和8年3月末）での見込み、今後の物価上昇分を含まず、外構工事費および土壌汚染対策費等を除く。",
    sourceUrl:
      "https://www.city.sendai.jp/sesakukoho/gaiyo/shichoshitsu/kaiken/2025/11/18kokusai2.html",
    sourceLabel: "仙台市公式サイト（市長記者会見）",
  },
  {
    period: "令和7年第4回定例会（12月9日・代表質疑）",
    title: "建設費増加をめぐる質疑",
    body: "鈴木すみえ議員は「青葉山エリア複合施設の整備建設費の増加要因」を質疑項目とした。高村直也議員は「音楽ホール・中心部震災メモリアル拠点の建設中止」を求め、議会だより要旨では概算建設工事費が基本計画から約200億円増額され548億円となり、さらに増える可能性があると指摘。市側は、費用縮減や財源確保に努めながら整備を着実に進めると答弁した。",
    sourceUrl:
      "https://gikai.city.sendai.jp/schedule/previous_meeting/meeting_2025/honjitsu_r7_1209.pdf",
    sourceLabel: "仙台市議会公式サイト（質疑項目）",
  },
  {
    period: "令和7年第4回定例会（12月10日・一般質問）",
    title: "複合施設に関する一般質問",
    body: "田村勝議員（市債の影響評価・将来負担）、石川建治議員（市民理解を得る説明・新県民会館とのすみ分け）、東城ひろみ議員、福田ようすけ議員（大阪・関西万博との比較）、伊藤ゆうた議員が音楽ホール・中心部震災メモリアル拠点複合施設に関する質問項目を掲げた。",
    sourceUrl:
      "https://gikai.city.sendai.jp/schedule/previous_meeting/meeting_2025/honjitsu_r7_1210.pdf",
    sourceLabel: "仙台市議会公式サイト（質問項目）",
  },
  {
    period: "令和8年第1回定例会（2月13日・代表質疑）",
    title: "整備費増加と市債負担をめぐる質疑",
    body: "鎌田城行議員は整備費が増加し続け大半を市債に依存するとして、一度立ち止まり音楽ホールとメモリアル拠点を切り離して再構築すべきだと求めた。市側は外部資金活用による市債発行の抑制等を図りながら一体整備の意義を市民と共有し着実に進めると答弁。すげの直子議員は総事業費646億円について市民と共に再検討すべきだと求め、市側は丁寧な対話を重ねていくと答弁した（いずれも議会だより要旨）。",
    sourceUrl: "https://www.gikai.city.sendai.jp/docs/212_02-03.pdf",
    sourceLabel: "仙台市議会公式サイト（議会だより要旨）",
  },
  {
    period: "令和8年第1回定例会",
    title: "令和8年度一般会計予算を可決（附帯意見付き）",
    body: "第14号議案「令和8年度仙台市一般会計予算」は令和8年3月12日に原案通り可決された。青葉山エリア複合施設整備事業については、財源の適切な確保および事業費の縮減に最大限努め、事業の必要性や妥当性について市民に対し丁寧かつ十分な説明を行った上で適切に執行することを強く求める附帯意見があった。議員提出の附帯決議（決議第1号）は否決された。",
    sourceUrl:
      "https://www.city.sendai.jp/yosandaichi/shise/zaise/zaimu/zaise/sendaishi/yosan/r8terekai/r8-1/index.html",
    sourceLabel: "仙台市公式サイト（予算案）",
  },
  {
    period: "令和8年3月",
    title: "基本設計完了（整備事業費見込み646億円）",
    body: "基本設計を完了。基本設計終了時点の整備事業費見込みは合計646億円（建設工事費582億円＝建築費548億円・外構工事費11億円・土壌汚染対策費23億円、設計・監理費30億円、関連整備費34億円）で、今後の物価上昇分を除く見込みとされた。",
    sourceUrl:
      "https://www.city.sendai.jp/sesakukoho/gaiyo/shichoshitsu/kaiken/2026/04/documents/01_jigyogaiyo.pdf",
    sourceLabel: "仙台市公式サイト（事業概要資料）",
  },
  {
    period: "令和8年4月14日",
    title: "市長記者会見で646億円を説明",
    body: "基本設計がまとまった段階の整備費用は、備品費や関連工事費用を含めて646億円であり、実施設計段階でさらに精査すると説明した。",
    sourceUrl:
      "https://www.city.sendai.jp/sesakukoho/gaiyo/shichoshitsu/kaiken/2026/04/14aobayama3.html",
    sourceLabel: "仙台市公式サイト（市長記者会見）",
  },
  {
    period: "令和8年第2回定例会",
    title: "整備費と2,000席ホールの必要性をめぐる質問",
    body: "吉田ごう議員は当初の3倍を超える額が見込まれる整備費や県立劇場整備を踏まえた2,000席ホールの必要性等を整理し、基本構想や基本設計の段階からやり直すべきだと求めた。すげの直子議員は1,500席規模のシンプルな音楽ホールを仙台駅西口や県民会館跡地に整備した場合の試算と比較検討を求めた。市側は現計画で整備を進める趣旨を答弁した（議会だより要旨）。",
    sourceUrl: "https://www.gikai.city.sendai.jp/docs/213_04.pdf",
    sourceLabel: "仙台市議会公式サイト（議会だより要旨）",
  },
  {
    period: "令和8年11月30日",
    title: "ECI施工予定者選定、提案額786億円",
    body: "ECI方式の業務委託について施工予定者として設計段階から技術協力を受ける建設業者等を選定したと発表。建築・電気設備等5区分で提案された整備事業費は、減額提案があったものの関連費用等も含めて合計786億円となった。市は基本設計時点の646億円を上回る状況であり、基本理念や目指す施設像は維持しつつ、市・設計者・施工予定者の3者で協議しながら建設工事費の縮減に向けた見直しを行うとした。",
    sourceUrl:
      "https://www.city.sendai.jp/sesakukoho/gaiyo/shichoshitsu/kaiken/2026/11/30aobayama1.html",
    sourceLabel: "仙台市公式サイト（市長記者会見）",
  },
  {
    period: "令和8年第4回定例会（12月9日・10日・代表質疑）",
    title: "複合施設をめぐる代表質疑（答弁要旨は未公表）",
    body: "12月9日に鈴木勇治議員、鈴木広康議員、12月10日に村上かずひこ議員、斎藤範夫議員（「音楽ホールの諸課題」）、高見のり子議員（「音楽ホール等複合施設の基本設計のやり直し」「中心部震災メモリアル施設の役割と整備の在り方」）が質疑項目を掲げた。令和8年12月11日時点で答弁要旨は議会だより等で確認できていないため、答弁内容は掲載していない。",
    sourceUrl:
      "https://gikai.city.sendai.jp/schedule/previous_meeting/meeting_2026/honjitsu_r8_1210.pdf",
    sourceLabel: "仙台市議会公式サイト（質疑項目）",
  },
  {
    period: "名称・条例について",
    title: "正式名称は設置条例の段階で決定予定",
    body: "公式名称は「音楽ホール・中心部震災メモリアル拠点複合施設」または「（仮称）国際センター駅北地区複合施設」で、「市民音楽ホール」という正式名称は確認できていない。正式な施設名称は設置条例を定める段階で決定するとされており、今回確認できた範囲では施設設置条例はまだ制定されていない。",
    sourceUrl:
      "https://www.city.sendai.jp/aobayamaeria/hukugoushisetsu/seibi/documents/kannriunneishishin_all.pdf",
    sourceLabel: "仙台市公式サイト（管理運営指針）",
  },
];
