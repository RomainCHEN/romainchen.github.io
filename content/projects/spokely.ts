import type { Project } from '../types';

/**
 * Spokely. Open-source English prosody score studio (MIT).
 *
 * Evidence discipline: deployed and open-sourced at spokely.z-chen.dev,
 * backed by 136 unit tests, 29 mocked Playwright e2e tests, a six-run
 * invariant check, and an ASR verifier calibrated on 22 real MiMo transcripts.
 * No expert benchmark or listener comprehensibility study has run yet.
 */
export const spokely: Project = {
  slug: 'spokely',
  index: '03',
  title: 'Spokely',
  subtitle: {
    en: 'Turning an English script into a readable prosody score without changing a word',
    zh: '不改原稿一字，把英文讲稿排成可直接开口读的韵律乐谱',
  },
  blurb: {
    en: 'An open-source Next.js studio (MIT) that lays breath groups, focus, weak forms, links and pitch contours over a speaker’s own script, paired with ASR-verified audio and a public counter-evidence audit.',
    zh: '开源 Next.js 英语韵律乐谱工作室（MIT）。不改原稿一字，直接在讲稿上标出意群、调核、弱读、连读和语调线，配有经 ASR 核对的示范音与公开反证审计。',
  },
  period: { en: 'Nov to Dec 2026 · Shipped', zh: '2026 年 11 月至 12 月 · 已上线' },
  role: {
    en: 'Sole developer, linguistic notation design and literature audit',
    zh: '独立开发、视觉记谱设计与文献证据审计',
  },
  discipline: {
    en: 'Computer-assisted pronunciation · Visual prosody · LLM harness',
    zh: '计算机辅助发音训练 · 视觉韵律 · 大模型约束框架',
  },
  tags: [
    'Next.js 16',
    'TypeScript',
    { en: 'Visual prosody', zh: '视觉韵律' },
    { en: 'LLM harness', zh: '大模型约束框架' },
    { en: 'ASR verification', zh: '语音识别核对' },
    { en: 'Open source', zh: '开源' },
  ],
  hero: {
    src: '/work/spokely/cover.webp',
    w: 2400,
    h: 1800,
    after: 'Sparse typographic cues carry spoken rhythm without scoring accents',
    thumb: { src: '/work/spokely/cover-thumb.webp', w: 1248, h: 936 },
    alt: {
      en: 'The Spokely studio on a warm-paper canvas: the 37-word English script and four delivery presets labelled by evidence tier on the left, and the six-group prosody score with layer toggles, playback speed control, rehearsal and export buttons, and notation legend on the right.',
      zh: '暖纸色调的 Spokely 工作台界面：左侧为 37 词英文讲稿与四套带证据等级标签的预设，右侧为六组韵律乐谱、图层开关、倍速控制、提词排练、导出按钮及底部记谱图例。',
    },
  },
  film: {
    src: '/work/spokely/promo-web.mp4',
    poster: '/work/spokely/promo-poster.webp',
    title: { en: 'Spokely, a 43-second film', zh: 'Spokely 宣传片，43 秒' },
    tracks: [
      { src: '/work/spokely/promo-en.vtt', lang: 'en', label: 'English' },
      { src: '/work/spokely/promo-zh.vtt', lang: 'zh', label: '中文' },
    ],
  },
  links: [
    {
      label: { en: 'Live studio', zh: '在线工作台' },
      href: 'https://spokely.z-chen.dev',
      primary: true,
    },
    {
      label: { en: 'Repository (MIT)', zh: '开源仓库（MIT）' },
      href: 'https://github.com/RomainCHEN/spokely',
    },
    {
      label: { en: 'Research & counter-evidence', zh: '研究与反证页' },
      href: 'https://spokely.z-chen.dev/research',
    },
  ],
  chapter: {
    figure: '6 / 6',
    fact: {
      en: 'live-model runs across three scripts and two presets returned the script word for word',
      zh: '轮实模核验全部一字不差地还原原稿（3 篇讲稿 × 2 套预设）',
    },
  },
  facts: [
    {
      label: { en: 'Core invariant', zh: '核心不变量' },
      value: {
        en: 'Model returns token indices only; client checks exact script reconstruction before render',
        zh: '模型只返回词下标，客户端逐词核对原文还原后才渲染谱面',
      },
    },
    {
      label: { en: 'Notation & presets', zh: '记谱与预设' },
      value: {
        en: '6 toggleable prosody layers across 4 presets labelled by evidence tier (B / C / D)',
        zh: '6 个可开关韵律图层，4 套按证据等级（B / C / D）标注的预设',
      },
    },
    {
      label: { en: 'Reference audio', zh: '示范音核对' },
      value: {
        en: 'Per-group MiMo TTS, client-timed pauses, 0.85–1.5× scaling and ASR word verification',
        zh: '按意群合成 MiMo 示范音、客户端控停顿、0.85–1.5× 调速与 ASR 逐词核对',
      },
    },
    {
      label: { en: 'Engineering & tests', zh: '工程与测试' },
      value: {
        en: 'MIT open source; 136 Vitest unit tests, 29 Playwright e2e tests, 6-run eval',
        zh: 'MIT 开源；136 个单元测试、29 个端到端测试与 6 轮实模核验',
      },
    },
  ],
  featured: true,
  sections: [
    {
      kind: 'lede',
      body: {
        en: [
          'Plain text hides how spoken English compresses, links and shifts pitch across short breath groups, so speakers who know every word can still sound recited.',
          'Spokely (spokely.z-chen.dev, MIT) adds a readable prosody layer over your script while keeping every word, punctuation mark and accent untouched.',
        ],
        zh: [
          '纯文本看不出英语口语里的意群切分、弱读、连读和音高起伏，许多认识每个词的非母语者一开口还是像照本宣科。',
          'Spokely（spokely.z-chen.dev，MIT）直接把韵律排在原稿上，不改动一字一标点，也不给口音打分。',
        ],
      },
    },
    {
      kind: 'metrics',
      heading: { en: 'Four measured checks from code, live runs and literature', zh: '代码、实模核验与文献审计的四组数字' },
      items: [
        {
          value: '6 / 6',
          label: { en: 'live runs passed exact token reconstruction', zh: '轮实模核验全部通过原文精确还原' },
          note: { en: '0 function endings, 0 invalid links, 0 fallbacks', zh: '功能词结尾、无效连读与离线兜底均为 0' },
        },
        {
          value: '1.9–3.5',
          unit: { en: 's', zh: '秒' },
          label: { en: 'streaming latency on 55–113 word scripts', zh: '55 至 113 词讲稿流式标注耗时' },
          note: { en: 'NDJSON streams paragraph by paragraph', zh: '按段落 NDJSON 流式渲染' },
        },
        {
          value: '136 + 29',
          label: { en: 'automated unit and e2e tests', zh: '项自动化测试覆盖引擎与界面' },
          note: { en: '136 Vitest unit and 29 Playwright e2e tests', zh: '136 个 Vitest 单元测试与 29 个 Playwright 测试' },
        },
        {
          value: '176 + 40',
          label: { en: 'references in research notes and recency audit', zh: '篇文献收入研究笔记与时效审计' },
          note: { en: '5 counter-findings reshaped UI and claims', zh: '其中 5 项反证直接改写了界面与主张' },
        },
      ],
    },
    {
      kind: 'prose',
      heading: { en: 'Sparse typographic cues carry spoken rhythm without scoring accents', zh: '克制的排版记号传递口语节奏，不评口音' },
      body: {
        en: [
          'Each line encodes tonality, tonicity and tone (Wells, 2006; Brazil, 1997; Gilbert, 2008). Following Fischer et al. (2026) and Skarnitzl (2026), Spokely keeps breath groups to 3–8 words with at most two peaks: a nucleus and an optional earlier anchor.',
          'Line breaks cue clauses (Buchholz & Hoek, 2026), extra leading marks pauses, and contours sit under the nucleus. Whitelisted clitics (*I’m a*) join visually without altering tokens or spacing (Wynne et al., 2017; Zingler, 2022).',
        ],
        zh: [
          '谱面每行对应意群边界、调核落点与音高走向（Wells, 2006）。参照近年视觉韵律研究，每组控制在 3 至 8 词，最多标一个调核和一个较早次峰。',
          '换行提示从句整合，行间留白表示停顿，语调线落在调核下方。像 *I’m a* 这类合读词仅加细弧，不改底层词元与空格。',
        ],
      },
    },
    {
      kind: 'figure',
      src: '/work/spokely/score-notation.webp',
      w: 1614,
      h: 1800,
      alt: {
        en: 'Close-up of the Spokely prosody score panel: score and plain view toggle, six layer toggles (Focus, Weak Form, Chunks, Linking, Tone, Breath), full-script and per-paragraph audio controls with 1x speed selector, six annotated breath groups with contours, hollow-dot anchors, weak forms, clitic join and linking arcs, and the six-item legend underneath.',
        zh: 'Spokely 韵律乐谱面板特写：含谱面与纯文本切换、六个图层开关、播放与 1× 语速按钮、六组带语调线和连读弧线的意群，以及底部图例。',
      },
      caption: {
        en: 'Six independent layer toggles let speakers start with breath groups and focus before adding weak forms or links.',
        zh: '六个韵律图层均可单独开关，可以先只看意群和调核，熟悉后再逐层打开弱读与连读。',
      },
    },
    {
      kind: 'table',
      heading: { en: 'Six score marks and the code guards behind each', zh: '六类谱面记号与对应的程序守护规则' },
      head: [
        { en: 'Mark on the page', zh: '页面记号' },
        { en: 'Spoken action', zh: '对应读法' },
        { en: 'System guard', zh: '程序守护规则' },
      ],
      rows: [
        [
          { en: 'Bold word + contour', zh: '加粗词与下方语调线' },
          { en: 'Nucleus: main pitch movement lands here', zh: '调核，主要音高变化落在此词' },
          { en: 'Normaliser and audit block function-word nuclei', zh: '规范修复与审计共同拦截功能词调核' },
        ],
        [
          { en: 'Hollow dot underneath', zh: '词下空心小圆点' },
          { en: 'Anchor: lighter lift on an earlier second peak', zh: '次峰，在调核前做较轻抬升' },
          { en: 'Capped at two peaks; anchor must precede nucleus', zh: '每组最多两峰，次峰必须位于调核之前' },
        ],
        [
          { en: 'Small grey word', zh: '缩小浅灰色词' },
          { en: 'Weak form: read lighter and faster', zh: '弱读词，读得更轻、更快' },
          { en: 'Restricted to weakable function words; content words flagged', zh: '限定可弱读功能词表，实义词误标即告警' },
        ],
        [
          { en: 'Thin arc / clitic arc', zh: '词间细弧与合读小弧' },
          { en: 'Link final sound forward or fuse clitic pair', zh: '尾音连读或附着词合读' },
          { en: 'Orthographic link filter and curated clitic whitelist', zh: '连读过拼写过滤，合读仅限白名单' },
        ],
        [
          { en: 'Extra space between lines', zh: '行间加宽留白' },
          { en: 'Pause and breathe at the thought boundary', zh: '在意群边界换气停顿' },
          { en: 'Shared pause lengths drive duration estimate and audio gaps', zh: '同一停顿时长同步驱动预计用时与音频间隔' },
        ],
        [
          { en: 'Small ? or ! marker', zh: '行末问号或叹号' },
          { en: 'Try another reading (?), or note a skipped clip (!)', zh: '问号提示换读法，叹号提示该行示范音已跳过' },
          { en: 'Surfaces low-confidence plans and ASR-withheld clips', zh: '暴露低置信方案与 ASR 核对拦截' },
        ],
      ],
      caption: {
        en: 'Each mark maps to deterministic checks in `normalize.ts`, `audit.ts` and `speech-verify.ts`. Delivery presets also carry explicit evidence tiers: Clear & global (B), Natural flow (C), Executive presence (D), Storyteller (D).',
        zh: '记号对应 `normalize.ts`、`audit.ts` 与 `speech-verify.ts` 中的校验规则。四套预设亦标明证据等级：清晰优先（B）、自然语流（C）、高管气场与故事感（D）。',
      },
    },
    {
      kind: 'pipeline',
      heading: { en: 'Index-only annotation keeps the model from editing a single word', zh: '只输出词下标的管线，从接口层杜绝模型改字' },
      intro: {
        en: ['The model proposes prosody using token indices only; deterministic code protects the script and enforces structure.'],
        zh: ['底层模型只返回词下标，原文完整性与结构规则全部由确定性代码守护。'],
      },
      stages: [
        {
          id: '01',
          title: { en: 'Tokenise & chunk', zh: '分词与切块' },
          what: {
            en: 'Normalises whitespace only and splits scripts into <= 100-token chunks without crossing paragraphs (`tokenize.ts`).',
            zh: '仅规整空白字符，按句界切为不超过 100 词且不跨段的文本块（`tokenize.ts`）。',
          },
          why: {
            en: 'Freezing server tokens makes exact text preservation verifiable end to end.',
            zh: '服务端先锁定词元数组，整条链路才可逐词核验原文不变。',
          },
        },
        {
          id: '02',
          title: { en: 'Context & index pass', zh: '全文摘要与下标标注' },
          what: {
            en: 'Runs one context brief, then annotates up to three chunks in parallel via DeepSeek against an index-only Zod schema.',
            zh: '先提炼整稿语境摘要，再并行调用 DeepSeek 按纯下标 Zod 结构标注。',
          },
          why: {
            en: 'A model that cannot emit prose cannot rewrite words or drop clauses.',
            zh: '模型没有文字输出通道，就不可能悄悄改词或漏句。',
          },
        },
        {
          id: '03',
          title: { en: 'Deterministic normaliser', zh: '确定性规范修复' },
          what: {
            en: 'Repairs gaps, enforces 3–8 word groups (9 if no safe split), picks nuclei, caps two peaks and filters links (`normalize.ts`).',
            zh: '修补覆盖缺口，控制 3 至 8 词意群、选调核、限两峰并过滤连读（`normalize.ts`）。',
          },
          why: {
            en: 'Structural invariants belong in code rather than fragile prompt reminders.',
            zh: '结构不变量交给代码修复，比写进提示词更稳定。',
          },
        },
        {
          id: '04',
          title: { en: 'Audit & fallback', zh: '结构审计与局部兜底' },
          what: {
            en: 'Flags bad boundaries or nuclei for targeted review; timed-out chunks fall back to offline rhythm rules (`audit.ts`, `fallback.ts`).',
            zh: '标出非法边界与调核触发定向复核，超时块单独回退到离线规则（`audit.ts`、`fallback.ts`）。',
          },
          why: {
            en: 'Provider errors degrade one paragraph cleanly instead of breaking the script.',
            zh: '接口异常只影响局部段落，不中断整稿也不捏造文字。',
          },
        },
        {
          id: '05',
          title: { en: 'Client check', zh: '客户端逐词还原校验' },
          what: {
            en: 'Streams NDJSON per paragraph, then checks every flattened token against a fresh tokenisation before display.',
            zh: '按段流式下发 NDJSON，渲染前展开全部词元与原稿重新分词逐一比对。',
          },
          why: {
            en: 'First lines appear fast while zero-alteration stays enforced in the browser.',
            zh: '首屏响应快，同时在渲染前把牢「一字不改」的底线。',
          },
        },
      ],
    },
    {
      kind: 'prose',
      heading: { en: 'Client-timed pauses and ASR checks keep reference audio honest', zh: '客户端控停顿加 ASR 逐词核对，让示范音不说谎' },
      body: {
        en: [
          'Twelve repeat Xiaomi MiMo TTS probes showed per-group stress prompts do not reproduce reliably without a seed. Spokely therefore guarantees what code controls: per-group synthesis, trimmed edge silence (`audio-trim.ts`), score-timed pauses and proportional 0.85–1.5× scaling.',
          'Because TTS also misreads initialisms (*NYU*) and rare words (*prosody*), every clip passes MiMo ASR verification (`speech-verify.ts`, calibrated on 22 transcripts) with up to three tries in 50 s; still-wrong lines are skipped and marked `!`.',
        ],
        zh: [
          '12 次 MiMo TTS 实测显示无种子时提示词控重音不稳。因此停顿改由代码保证：按意群合成、裁掉首尾静音、按谱插停顿并 0.85–1.5× 调速。',
          '合成音还会读错 *NYU*、*prosody* 等词。每段播前过 MiMo ASR 核对（基于 22 份转写校准），50 秒内最多重试三次，仍错则跳过标叹号。',
        ],
      },
    },
    {
      kind: 'figure',
      src: '/work/spokely/teleprompter.webp',
      w: 2400,
      h: 1500,
      alt: {
        en: 'The dark-mode rehearsal teleprompter showing the six-group prosody score in large type, with top controls for font size (90%), target duration (0:18), mirror mode, fullscreen, cue toggle and Start button, and a footer stating that rehearsal sends no requests.',
        zh: '深色排练提词器视图：居中大字显示六组韵律谱，顶栏含字号、目标时长、镜像、全屏和提示开关，底栏注明本地运行不发请求。',
      },
      caption: {
        en: 'Local rehearsal teleprompter: scroll speed follows target duration, cues toggle off on demand, and zero network calls fire.',
        zh: '本地排练提词器：按目标时长自动定速，熟读后可关闭提示，全程不发网络请求。',
      },
    },
    {
      kind: 'prose',
      heading: { en: 'Five counter-findings reshaped product claims and UI controls', zh: '五项反证文献直接改写了产品边界与界面控件' },
      body: {
        en: [
          'Alongside the code, Spokely publishes 176 references and a 40-paper 2023–2026 recency audit. Five counter-findings directly constrained the studio instead of staying buried in footnotes.',
          'The UI states it does not fix individual sounds or remove accent bias, flags low-confidence plans with `?` and one-click alternatives, and exposes all six cue layers as opt-in toggles.',
        ],
        zh: [
          '代码之外，仓库公开了 176 篇研究笔记与 40 篇 2023–2026 年时效审计论文。其中五项反证直接改写了界面与边界，没有留在脚注里。',
          '工作台写明不纠单音、不宣称消除口音偏见，用问号与一键换读法提示模型低置信方案，并把六个图层全部做成渐进开关。',
        ],
      },
    },
    {
      kind: 'table',
      heading: { en: 'How five counter-findings changed Spokely', zh: '五项反证文献如何改写 Spokely 的设计' },
      head: [
        { en: 'Counter-finding', zh: '反证结论' },
        { en: 'Design change in Spokely', zh: '对 Spokely 的改动' },
      ],
      rows: [
        [
          { en: 'Quamer et al. (2025): segmental accuracy can outweigh prosody for comprehensibility', zh: 'Quamer et al.（2025）：音段准确度对可理解度的影响有时超过韵律' },
          { en: 'Studio explicitly states it does not correct individual phonemes', zh: '界面明确说明本工具不纠正单个音素' },
        ],
        [
          { en: 'Maindidze & Randall (2025): standard-accent hiring advantage (d = 0.46) persists regardless of comprehensibility', zh: 'Maindidze & Randall（2025）：招聘中的标准口音优势（d = 0.46）不随可理解度消失' },
          { en: 'Refuses to claim clearer prosody removes listener bias', zh: '拒绝宣称说得更清楚就能消除口音偏见' },
        ],
        [
          { en: 'Wang & Sun (2026): 39.6% of LLM pronunciation verdicts gave coherent reasoning for a wrong answer', zh: 'Wang & Sun（2026）：39.6% 的大模型发音反馈推理自洽但结论错误' },
          { en: 'Added the low-confidence `?` marker and one-click alternative reading', zh: '加入低置信小问号提示与一键切换备选读法' },
        ],
        [
          { en: 'Pataca et al. (2023); Fischer et al. (2026): dense visual marks hurt readability', zh: 'Pataca et al.（2023）、Fischer et al.（2026）：视觉记号过密会拉低可读性' },
          { en: 'Six layers toggle progressively instead of dumping all marks at once', zh: '六个韵律层全部支持按需分层开关' },
        ],
        [
          { en: 'Thomson & Derwing (2026); Levis (2024): accent-reduction claims lack ethical and empirical footing', zh: 'Thomson & Derwing（2026）、Levis（2024）：口音消除主张缺乏伦理与实证基础' },
          { en: 'Positions Spokely strictly as pre-speech layout with public DOI disclosures', zh: '明确界定为开口前排版辅助，并公开列出文献 DOI' },
        ],
      ],
      caption: {
        en: 'Every counter-finding links directly to its publisher DOI on spokely.z-chen.dev/research.',
        zh: '五项反证在 spokely.z-chen.dev/research 上均附出版社 DOI 链接供核查。',
      },
    },
    {
      kind: 'figure',
      src: '/work/spokely/research-counter.webp',
      w: 2400,
      h: 1955,
      alt: {
        en: 'The dark counter-evidence section on spokely.z-chen.dev/research displaying five numbered counter-findings (Quamer et al. 2025, Maindidze & Randall 2025, Wang & Sun 2026, Pataca et al. 2023 and Fischer et al. 2026, Thomson & Derwing 2026 and Levis 2024) with DOI links and bottom disclosures on synthetic voice hierarchies and accent reduction.',
        zh: '线上研究页的反证板块，以深色卡片列出五项带 DOI 链接的反证文献及合成语音与口音边界说明。',
      },
      caption: {
        en: 'Live counter-evidence panel on spokely.z-chen.dev/research, linking each boundary to its publisher DOI.',
        zh: '线上研究页的反证板块，每条设计边界都直连原论文 DOI。',
      },
    },
    {
      kind: 'evidence',
      heading: { en: 'Studio and invariants are verified; human studies have not run', zh: '工作台与系统不变量已核验，人工与听者实验待开展' },
      intro: {
        en: ['Shipped open-source software with verified structural and audio invariants; expert and listener studies have not yet run.'],
        zh: ['开源工作台已上线，结构与音频核对已实测，专家基准和听者实验尚未开展。'],
      },
      items: [
        {
          label: { en: 'Hosted studio, score engine, teleprompter & exports', zh: '线上工作台、谱面引擎、提词器与导出' },
          state: 'shipped',
          detail: {
            en: 'Live at spokely.z-chen.dev (MIT, Next.js 16), covered by 136 unit and 29 e2e tests with no script database.',
            zh: '按 MIT 部署于 spokely.z-chen.dev，含 136 个单元与 29 个端到端测试，无服务端稿件库。',
          },
        },
        {
          label: { en: 'Six-run annotation invariant check', zh: '六轮实模标注不变量核验' },
          state: 'piloted',
          detail: {
            en: 'Three scripts × two presets passed 6 / 6 exact reconstruction with 0 structural violations in 1.9–3.5 s (not a human gold standard).',
            zh: '3 篇讲稿 × 2 套预设全部通过原文还原，零结构违规，耗时 1.9–3.5 秒（非专家基准）。',
          },
        },
        {
          label: { en: 'ASR-verified reference playback calibration', zh: '示范音 ASR 逐词核对校准' },
          state: 'piloted',
          detail: {
            en: 'Calibrated on 22 real MiMo transcripts; a 10-clip run on 1 Dec 2026 withheld 2 mispronounced clips (re-ASR confirmed TTS fault).',
            zh: '基于 22 份转写校准；2026 年 12 月 1 日 10 段实测拦截 2 段错词音频（复测确认为合成端出错）。',
          },
        },
        {
          label: { en: 'Expert annotation benchmark (20–30 scripts)', zh: '专家标注基准（20–30 篇讲稿）' },
          state: 'designed',
          detail: {
            en: 'Repository protocol specifies phonetician comparison across boundaries, nuclei, weak forms and links; not yet run.',
            zh: '研究笔记已写明对照语音专家评估边界、调核、弱读与连读的方案，尚未实施。',
          },
        },
        {
          label: { en: 'Within-subject read-aloud listener study', zh: '被试内朗读与听者可理解度实验' },
          state: 'planned',
          detail: {
            en: 'Planned comparison of plain text, structure + focus, and full flow on comprehensibility, fluency and load; no gain claimed beforehand.',
            zh: '计划对比纯文本、意群加调核与完整语流下的可理解度、流利度与负荷，实验前不作宣称。',
          },
        },
      ],
    },
    {
      kind: 'refs',
      heading: { en: 'Selected references (10 of 176)', zh: '核心参考文献（节选 10 / 176）' },
      items: [
        {
          text: 'Wells, J. C. (2006). English Intonation: An Introduction. Cambridge University Press.',
        },
        {
          text: 'Brazil, D. (1997). The Communicative Value of Intonation in English. Cambridge University Press.',
        },
        {
          text: 'Gilbert, J. B. (2008). Teaching Pronunciation: Using the Prosody Pyramid. Cambridge University Press.',
        },
        {
          text: 'Munro, M. J., & Derwing, T. M. (1995). Foreign accent, comprehensibility, and intelligibility in the speech of second language learners. Language Learning, 45(1), 73–97.',
          href: 'https://doi.org/10.1111/j.1467-1770.1995.tb00963.x',
        },
        {
          text: 'de Lacerda Pataca, C., Watkins, M., Peiris, R., Lee, S., & Huenerfauth, M. (2023). Visualization of speech prosody and emotion in captions: Accessibility for deaf and hard-of-hearing users. Proceedings of the 2023 CHI Conference on Human Factors in Computing Systems, 1–15.',
          href: 'https://doi.org/10.1145/3544548.3581511',
        },
        {
          text: 'Quamer, W., et al. (2025). Disentangling segmental and prosodic factors to non-native speech comprehensibility. IEEE/ACM Transactions on Audio, Speech, and Language Processing.',
          href: 'https://doi.org/10.1109/TASLPRO.2025.3592320',
        },
        {
          text: 'Maindidze, H. T., & Randall, J. G. (2025). A meta-analysis of accent bias in employee interviews. International Journal of Selection and Assessment.',
          href: 'https://doi.org/10.1111/ijsa.12519',
        },
        {
          text: 'Fischer, K., Niebuhr, O., Alm, M., & Schümchen-Schram, N. (2026). Intuitive visualization of intonation for foreign language learners. Speech Communication, 180, 103391.',
          href: 'https://doi.org/10.1016/j.specom.2026.103391',
        },
        {
          text: 'Skarnitzl, R. (2026). Four pillars of phrasal prosody: A phrase-centric framework for teaching English prosody. Language Teaching, 1–14.',
          href: 'https://doi.org/10.1017/S0261444826101451',
        },
        {
          text: 'Wang, R., & Sun, K. (2026). Prior over evidence: Stereotype-driven diagnosis in LLM-based L2 pronunciation feedback. arXiv.',
          href: 'https://doi.org/10.48550/arXiv.2606.15325',
        },
      ],
      note: {
        en: 'Selected from the 176 references and 40-paper 2023–2026 recency audit published in the Spokely repository (`research/`) and live research page.',
        zh: '节选自 Spokely 仓库（`research/`）与线上研究页公开整理的 176 篇文献及 40 篇 2023–2026 年时效审计文献。',
      },
    },
  ],
};
