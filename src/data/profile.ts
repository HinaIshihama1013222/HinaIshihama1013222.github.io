/** サイト全体で使う基本情報。ここを直すと全ページに反映される。 */
export const profile = {
  name: '石濱 日菜',
  nameKana: 'いしはま ひな',
  /** SNS（X・Instagram）で使っている名前 */
  handle: 'くろひな',
  nameEn: 'Hina Ishihama',
  handleEn: 'Kurohina',
  /** トップの一言（たたき台） */
  catch: '課題を解決するためのものづくりと、作業の効率化に関心があります。',
  affiliation: [
    '筑波技術大学大学院 技術科学研究科 産業技術学専攻 修士1年',
    '共創データ工学研究室（BRIDGE Lab.）',
  ],
  /** 研究室のサイト（所属の研究室名にリンクする） */
  labUrl: 'https://ntutbridgelab.github.io/',
  github: 'https://github.com/HinaIshihama1013222',
  githubUser: 'HinaIshihama1013222',
  x: 'https://x.com/every_Kurohina',
  xUser: 'every_Kurohina',
  repo: 'https://github.com/HinaIshihama1013222/HinaIshihama1013222.github.io',
  /**
   * メールアドレスはスパム対策で、ユーザー名を逆順にして持ち、ブラウザ上で組み立てる。
   * 学内アドレス（2028年3月の修了まで有効。修了前に差し替える） a263102 → 201362a
   */
  mailUserReversed: '201362a',
  mailDomain: 'a.tsukuba-tech.ac.jp',
};

export const education = [
  { period: '2008.04 – 2016.03', text: '茨城県立霞ケ浦ろう学校 幼稚部・小学部' },
  { period: '2016.04 – 2019.03', text: '筑波大学附属聴覚特別支援学校 中学部' },
  { period: '2019.04 – 2022.03', text: '筑波大学附属聴覚特別支援学校 高等部 普通科' },
  { period: '2022.04 – 2026.03', text: '筑波技術大学 産業技術学部 産業情報学科 情報科学コース' },
  { period: '2026.04 – 2028.03（予定）', text: '筑波技術大学大学院 技術科学研究科 産業技術学専攻' },
];

export type SkillGroup = { level: string; items: { name: string; note?: string }[] };

export const skills: SkillGroup[] = [
  {
    level: 'よく使う',
    items: [
      { name: 'Python', note: '約3年。高校でゲーム制作、研究でデータ分析、Raspberry Pi での実装' },
      { name: 'JavaScript', note: '約2年半。開発サークルでWebアプリをチーム開発' },
      { name: 'HTML / CSS', note: 'Webアプリ開発' },
    ],
  },
  {
    level: '複数のアプリで使用',
    items: [
      { name: 'Node.js', note: 'チーム開発' },
      { name: 'PostgreSQL', note: '授業で使用したほかアプリ開発にも使用' },
      { name: 'SQLite', note: '授業の課題（個人開発）、Discord Bot' },
      { name: 'Git / GitHub', note: 'チーム開発' },
    ],
  },
  {
    level: '研究で使用',
    items: [
      { name: 'Raspberry Pi 5', note: '研究の装置の実装' },
      { name: 'ELAN', note: '会話の動画アノテーション' },
    ],
  },
  {
    level: '入門程度',
    items: [
      { name: 'C', note: '講義で約1年半' },
      { name: 'Java', note: '講義で約1年' },
      { name: 'Kotlin' },
      { name: 'Arduino' },
      { name: 'Unity / C#', note: '授業の課題でRPGを個人開発' },
      { name: 'Verilog HDL', note: '講義で約半年' },
      { name: 'VBScript', note: '独学。プログラミングを始めたきっかけ' },
    ],
  },
];

export const certifications = [
  { date: '2025.09', name: '同行援護従業者養成研修（一般課程）修了' },
  { date: '2022.12', name: '基本情報技術者' },
  { date: '2021.05', name: 'ITパスポート' },
  { date: '2023.02', name: '普通自動車第一種運転免許（AT限定）' },
];

export const process = [
  'アジャイル開発（グループ開発3回、RSGT参加）',
  'GitHubを使ったチーム開発',
  '会話分析・ユーザー実験の設計と評価',
];
