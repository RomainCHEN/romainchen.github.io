import type { Project } from '../types';

/**
 * Spokely. Open-source English prosody score studio (MIT).
 *
 * Evidence discipline: the studio is deployed and open-sourced at
 * spokely.z-chen.dev, backed by 136 unit tests, 29 mocked Playwright e2e tests,
 * a six-run invariant check, and an ASR verifier calibrated on 22 real MiMo
 * transcripts. No expert benchmark or listener comprehensibility study has run
 * yet, and the page states that boundary explicitly.
 */
export const spokely: Project = {
  slug: 'spokely',
  index: '03',
  title: 'Spokely',
  subtitle: {
    en: 'Turning an English script into a readable prosody score without changing a word',
    zh: '不改动原稿一字，把英文讲稿排成可直接开口读的韵律乐谱',
  },
  blurb: {
    en: 'An open-source Next.js studio (MIT) that marks breath groups, focus, weak forms, links and tone contours directly on a speaker’s script, paired with ASR-verified reference audio and an explicit counter-evidence audit.',
    zh: '开源 Next.js 英语韵律乐谱工作室（MIT 许可）。不改动用户原稿一字，在页面上标出意群、调核、弱读、连读和语调线，配有经语音识别核对的示范音，并公开整理证据边界与反证文献。',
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
    after: 'Visual prosody, not accent scoring',
    thumb: { src: '/work/spokely/cover-thumb.webp', w: 1248, h: 936 },
    alt: {
      en: 'The Spokely studio on a warm-paper canvas: the 37-word English script and four delivery presets labelled by evidence tier on the left, and the six-group prosody score with layer toggles, playback speed control, rehearsal and export buttons, and notation legend on the right.',
      zh: '暖纸色调的 Spokely 工作台界面。左侧为 37 词英文讲稿输入框及四套带证据等级标签的预设，右侧为六组韵律乐谱、图层开关、朗读倍速控制、提词排练和导出按钮，底部附记谱图例。',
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
      en: 'real-model runs gave back the script word for word',
      zh: '轮实模核验全部一字不差地还原原稿',
    },
  },
  facts: [
    {
      label: { en: 'Core invariant', zh: '核心不变量' },
      value: {
        en: 'Model returns token indices only; client verifies exact script reconstruction before rendering',
        zh: '模型只返回词下标，客户端逐词核对原文完整还原后才显示谱面',
      },
    },
    {
      label: { en: 'Notation & presets', zh: '记谱与预设' },
      value: {
        en: '6 toggleable prosody layers across 4 presets labelled by evidence tier (B / C / D)',
        zh: '6 个可开关韵律图层，4 套按证据等级（B / C / D）标注的语气预设',
      },
    },
    {
      label: { en: 'Reference audio', zh: '示范音核对' },
      value: {
        en: 'Per-group MiMo TTS with client-timed pauses, 0.85–1.5× speed scaling and ASR word check',
        zh: '按意群合成 MiMo 示范音，客户端精确插入停顿、0.85–1.5× 联动调速并由 ASR 逐词核对',
      },
    },
    {
      label: { en: 'Engineering & tests', zh: '工程与测试' },
      value: {
        en: 'MIT open source; 136 Vitest unit tests, 29 Playwright e2e tests, 6-run invariant eval',
        zh: 'MIT 开源；136 个 Vitest 单元测试、29 个 Playwright 端到端测试与 6 轮实模核验',
      },
    },
  ],
  featured: true,
  sections: [
    {
      kind: 'lede',
      body: {
        en: [
          'A dictionary gives every English word a stable isolated shape, and most AI writing tools rewrite a speaker’s prose. Real spoken English does neither: words compress, link and shift pitch across short breath groups. Non-native speakers often know every word on the page and still sound recited because plain text leaves prosody invisible.',
          'Spokely is an open-source pre-speech layout layer (MIT) hosted at spokely.z-chen.dev. It keeps the speaker’s words, punctuation and accent intact while marking where a thought ends, which word carries the main pitch movement, what recedes and where sounds connect. It does not score accents or promise a native identity.',
        ],
        zh: [
          '词典给每个英文单词一套孤立的标准读音，多数 AI 写作工具则习惯直接改写用户的文稿。真实口语恰恰相反，词与词会在短意群里压缩、连读并重新分配音高。很多非母语者明明认识页面上的每个词，一开口却像在照本宣科，正是因为纯文本把韵律藏了起来。',
          'Spokely 是部署在 spokely.z-chen.dev 的开源英语韵律排版工作室（MIT 许可）。它保留说话人的原词、标点和口音，只补上意群切分、调核音高、弱读、连读和停顿这层信息。它不给口音打分，也不以消除口音为目标。',
        ],
      },
    },
    {
      kind: 'metrics',
      heading: { en: 'System and verification snapshot', zh: '系统与核验概览' },
      items: [
        {
          value: '6 / 6',
          label: { en: 'eval runs passed exact token reconstruction', zh: '轮实模核验全部通过原文精确还原' },
          note: { en: '0 function endings, 0 invalid links, 0 fallbacks', zh: '功能词结尾、无效连读与离线兜底均为 0' },
        },
        {
          value: '1.9–3.5',
          unit: { en: 's', zh: '秒' },
          label: { en: 'streaming annotation latency on 55–113 word scripts', zh: '55 至 113 词讲稿的流式标注耗时' },
          note: { en: 'NDJSON streams paragraph by paragraph', zh: '按段落 NDJSON 流式返回渲染' },
        },
        {
          value: '136 + 29',
          label: { en: 'automated tests across score engine and studio UI', zh: '项自动化测试覆盖谱面引擎与界面' },
          note: { en: '136 Vitest unit tests and 29 Playwright e2e tests', zh: '含 136 个单元测试与 29 个端到端测试' },
        },
        {
          value: '176 + 40',
          label: { en: 'references in the public research notes and recency audit', zh: '篇文献收入公开研究笔记与时效审计' },
          note: { en: '5 counter-findings directly reshaped the UI', zh: '其中 5 项反证直接改写了界面与主张' },
        },
      ],
    },
    {
      kind: 'prose',
      heading: { en: 'Visual prosody, not accent scoring', zh: '视觉韵律记谱，不评口音' },
      body: {
        en: [
          'Every line of a Spokely score encodes three classical decisions from *English Intonation* (Wells, 2006): tonality (where to break), tonicity (where prominence lands) and tone (how pitch leaves). That structure pairs with Brazil’s (1997) discourse intonation and Gilbert’s (2008) Prosody Pyramid, which lets cues open in layers instead of hitting the reader all at once.',
          'Recent visual-prosody studies narrow the typography further. Fischer et al. (2026) found that stylised contours paired with sparse stress marks outperformed dense symbolic notation, while Skarnitzl (2026) notes that spoken English phrases average roughly four words, rarely exceed seven and carry one or two peaks. Spokely therefore targets 3–8 words per breath group and caps prominence at a nucleus plus an optional earlier anchor.',
          'Typography carries rhythm without inventing phonetic symbols. Line breaks cue clause integration (Buchholz & Hoek, 2026), extra leading marks pauses instead of punctuation-like dots, and contours sit directly under the nucleus rather than at line end. Whitelisted clitics such as *I’m a* fuse visually through a hairline arc without changing underlying tokens or exported spacing (Wynne et al., 2017; Zingler, 2022).',
        ],
        zh: [
          'Spokely 的每一行谱面都对应 *English Intonation*（Wells, 2006）提出的三个核心判断。先定意群边界，再定调核落点，最后定音高走向。这套分工结合了 Brazil（1997）的语篇语调与 Gilbert（2008）的韵律金字塔，让各类视觉提示按层次逐步展开。',
          '近年的视觉韵律研究进一步明确了排版取舍。Fischer et al.（2026）比较了多种记谱方式，发现简化语调线配少量重音标记，效果好过密集的抽象符号。Skarnitzl（2026）指出英语口语短语常见长度约四个词，很少超过七个词，通常只带一到两个重音峰。因此 Spokely 将意群控制在 3 至 8 词，每组最多标一个调核和一个更早的次峰。',
          '页面尽量借排版传递节奏，避免堆砌音标墙。换行本身参与从句整合（Buchholz & Hoek, 2026），行间留白直接表示换气停顿，语调线也画在调核正下方，防止行尾抢走重音。像 *I’m a* 这类白名单附着词只用细弧线提示合读，底层词元和导出空格保持不变（Wynne et al., 2017；Zingler, 2022）。',
        ],
      },
      note: {
        en: 'Each delivery preset displays its own evidence tier in the studio: Clear & global (Evidence B) rests on grouping and nuclear stress, while Natural flow (C), Executive presence (D) and Storyteller (D) are labelled as style layers and design hypotheses.',
        zh: '工作台内的四套语气预设都直接标出了证据等级。清晰优先（B 级）基于证据最扎实的意群与调核研究，自然语流（C 级）、高管气场与故事感（D 级）则明确标为风格层或设计假设。',
      },
    },
    {
      kind: 'figure',
      src: '/work/spokely/score-notation.webp',
      w: 1614,
      h: 1800,
      alt: {
        en: 'Close-up of the Spokely prosody score panel: score and plain view toggle, six layer toggles (Focus, Weak Form, Chunks, Linking, Tone, Breath), full-script and per-paragraph audio controls with 1x speed selector, six annotated breath groups with contours, hollow-dot anchors, weak forms, clitic join and linking arcs, and the six-item legend underneath.',
        zh: 'Spokely 韵律乐谱面板特写。上方为谱面与纯文本切换、六个图层开关、全文与分段播放键及 1× 语速按钮，中间展示六组带语调线、空心点次峰、弱读灰词、合读与连读弧线的意群，底部为六项图例说明。',
      },
      caption: {
        en: 'The notation panel in the live studio. Every cue layer toggles independently, so a learner can start from breath groups and focus before turning on weak forms, clitic joins and linking arcs.',
        zh: '线上工作台的记谱面板特写。六个韵律图层均可独立开关，学习者可以先只看意群和调核，熟悉后再逐层打开弱读、合读和连读弧线。',
      },
    },
    {
      kind: 'table',
      heading: { en: 'How each mark maps to speech', zh: '谱面记号与系统守护对照' },
      head: [
        { en: 'Mark on the page', zh: '页面记号' },
        { en: 'Spoken action', zh: '对应读法' },
        { en: 'System guard', zh: '程序守护规则' },
      ],
      rows: [
        [
          { en: 'Bold word + contour underneath', zh: '加粗词与下方语调线' },
          { en: 'Nucleus: carry the main pitch movement here', zh: '调核，让主要音高变化落在此词' },
          { en: 'Normaliser and audit guard against function-word nuclei', zh: '规范修复与程序审计共同拦截功能词调核' },
        ],
        [
          { en: 'Hollow dot underneath', zh: '词下空心小圆点' },
          { en: 'Anchor: give an earlier second peak a lighter lift', zh: '次峰，在调核前做一次较轻的抬升' },
          { en: 'Capped at two peaks per group; anchor must precede nucleus', zh: '每组最多两峰，次峰必须位于调核之前' },
        ],
        [
          { en: 'Small grey word', zh: '缩小的浅灰色词' },
          { en: 'Weak form: read lighter and faster', zh: '弱读词，读得更轻、更快' },
          { en: 'Restricted to weakable function words; content words flagged', zh: '限定在可弱读功能词表内，实义词误标会触发告警' },
        ],
        [
          { en: 'Thin arc / clitic arc', zh: '词间细弧线与合读小弧' },
          { en: 'Link final sound forward or read clitic pair as one unit', zh: '把尾音顺滑连到下一词，或将附着词对合读' },
          { en: 'Orthographic link filter and curated clitic whitelist', zh: '连读须过拼写可行性过滤，合读仅限白名单搭配' },
        ],
        [
          { en: 'Extra space between lines', zh: '行间加宽的留白' },
          { en: 'Pause and breathe at the thought boundary', zh: '在意群边界自然换气停顿' },
          { en: 'Shared pause lengths drive duration estimate and audio gaps', zh: '同一套停顿时长同步控制预计用时与音频间隔' },
        ],
        [
          { en: 'Small ? or ! marker', zh: '行末小问号或叹号' },
          { en: 'Try another reading (?), or replay a skipped audio line (!)', zh: '问号提示有其他合理读法，叹号表示该行示范音被跳过' },
          { en: 'Exposes low-confidence plans and ASR-withheld audio clips', zh: '分别对应模型置信度提示与 ASR 核对未通过的拦截' },
        ],
      ],
      caption: {
        en: 'Visual marks map directly to deterministic checks in src/lib/score/normalize.ts and audit.ts, plus playback verification in speech-verify.ts.',
        zh: '页面上的每一类记号都对应源码里的确定性校验规则（normalize.ts 与 audit.ts）或语音核对机制（speech-verify.ts）。',
      },
    },
    {
      kind: 'pipeline',
      heading: { en: 'An index-only annotation harness', zh: '只输出下标的标注约束管线' },
      intro: {
        en: [
          'Spokely applies the same harness discipline as PaperCraft: an unchanged language model proposes prosody, while deterministic code protects the script and enforces structural rules. The model never returns text.',
        ],
        zh: [
          'Spokely 延续了和 PaperCraft 相同的约束框架思路。底层语言模型只提出韵律方案，原文完整性和结构规则全部交由确定性代码把关，模型本身永远不返回文字。',
        ],
      },
      stages: [
        {
          id: '01',
          title: { en: 'Tokenise & chunk', zh: '分词与切块' },
          what: {
            en: 'Normalises whitespace only and splits the script into chunks of at most 100 tokens at sentence or clause boundaries without crossing paragraphs (tokenize.ts).',
            zh: '仅规整空白字符，不改动任何词与标点，再按句子或从句边界切为不超过 100 词的文本块且不跨段（tokenize.ts）。',
          },
          why: {
            en: 'Freezing the token array on the server makes exact text preservation checkable end to end.',
            zh: '在服务端先锁定词元数组，整条链路才具备逐词核验原文不变的前提。',
          },
        },
        {
          id: '02',
          title: { en: 'Context brief & index-only pass', zh: '全文摘要与下标标注' },
          what: {
            en: 'Runs one whole-script context pass for terminology and stance, then annotates up to three chunks in parallel via DeepSeek against a Zod schema that accepts token indices only.',
            zh: '先生成一份整稿语境摘要以保持术语和语气一致，再并行调用 DeepSeek 标注最多三个文本块，Zod 结构只允许返回词下标。',
          },
          why: {
            en: 'A model that cannot emit prose cannot silently rewrite words, alter spelling or drop clauses.',
            zh: '模型连文字输出通道都没有，自然不可能悄悄改字、纠拼写或漏掉从句。',
          },
        },
        {
          id: '03',
          title: { en: 'Deterministic normaliser', zh: '确定性规范修复' },
          what: {
            en: 'Repairs coverage gaps and punctuation boundaries, enforces 3–8 word breath groups (9 only when every split cuts a phrase), picks a nucleus, caps two peaks and filters links and clitic joins (normalize.ts).',
            zh: '修补覆盖缺口和标点边界，将意群压在 3 至 8 词（无安全切点时才放宽到 9 词），选定调核、限制两峰并过滤连读与合读（normalize.ts）。',
          },
          why: {
            en: 'Structural invariants belong in deterministic code rather than fragile prompt reminders.',
            zh: '能用代码判定的结构约束交给程序修复，比反复写进提示词更稳定。',
          },
        },
        {
          id: '04',
          title: { en: 'Structural audit & fallback', zh: '结构审计与离线兜底' },
          what: {
            en: 'Flags function-word boundaries, invalid nuclei or implausible links for a targeted review pass; if a chunk times out or fails parsing, deterministic rhythm rules score that chunk alone (audit.ts, fallback.ts).',
            zh: '审计模块查出功能词边界、非法调核或异常连读后触发定向复核。单个块若超时或解析失败，仅该段回退到离线节奏规则（audit.ts、fallback.ts）。',
          },
          why: {
            en: 'A provider error degrades one paragraph cleanly instead of breaking the whole script or inventing text.',
            zh: '接口异常只会让局部退化为离线谱面，既不中断整稿，也不捏造文字。',
          },
        },
        {
          id: '05',
          title: { en: 'Client reconstruction check', zh: '客户端逐词还原校验' },
          what: {
            en: 'Streams NDJSON paragraph by paragraph (start, paragraph, done); on completion, the client flattens every token and compares it one by one with a fresh tokenisation before displaying the score.',
            zh: '通过 NDJSON 按段落流式下发结果，收齐后客户端展开全部词元，与原稿重新分词结果逐一比对，完全一致才渲染。',
          },
          why: {
            en: 'The user sees the first lines quickly while the zero-alteration invariant stays enforced in the browser.',
            zh: '既缩短了首屏等待，也把「一字不改」的底线守在最终呈现之前。',
          },
        },
      ],
    },
    {
      kind: 'prose',
      heading: { en: 'Reference audio that respects the score', zh: '跟着谱面走、先核对再播放的示范音' },
      body: {
        en: [
          'Continuous playback reads a whole script, paragraph, sentence group or single breath group using Xiaomi MiMo TTS. Early probes across 12 repeat API calls showed that per-group stress and tone prompts did not reproduce reliably because the provider exposes no seed or temperature. Rather than overclaiming audio control, Spokely treats prosody prompts as a nudge and guarantees what code can actually control: pause placement.',
          'Continuous playback synthesises one clip per breath group (merging across short pauses), trims edge silence in the browser (audio-trim.ts), and inserts the score’s own pause lengths between clips. Changing speed across 0.85–1.5× scales speech rate and pause gaps by the same factor so the rhythm stays proportional.',
          'Synthetic voices also misread text: in real probes, MiMo garbled spelled-out initialisms such as *NYU* and swapped uncommon words such as *prosody*. Before any clip plays or enters the cache, the server transcribes it with MiMo ASR and compares it word by word against the sent text (speech-verify.ts, calibrated on 22 real transcripts). Initialisms require an exact match; failed clips get up to three synthesis attempts inside a 50-second budget, and any line that still fails is withheld, skipped and marked with an exclamation sign.',
        ],
        zh: [
          '示范音使用小米 MiMo TTS，可按全文、段落、句群或单个意群播放。此前 12 次重复调用实测表明，由于接口不提供随机种子，靠提示词控制单组重音和语调并不稳定。因此 Spokely 不夸大音频可控性，只把语调提示当作轻度引导，把真正能保证的停顿位置交由客户端落实。',
          '连续播放时，系统按意群切段合成，在浏览器里裁掉首尾多余静音（audio-trim.ts），再按谱面规定的时长插入停顿。语速在 0.85–1.5× 间切换时，声音和停顿间隔按同一倍率缩放，整段节奏比例不会走样。',
          '合成语音还偶有读错词的情况，例如把 *NYU* 读乱，或把 *prosody* 换成别的词。每段音频播放或缓存前，服务端会先调用 MiMo ASR 转写，再按 22 份实测转写校准的规则逐词比对（speech-verify.ts）。首字母缩写必须完全匹配，校验未通过则在 50 秒预算内重新合成，总计最多尝试三次，仍失败则跳过并标上叹号。',
        ],
      },
      note: {
        en: 'In a real 10-clip verification run on 1 December 2026, two mispronounced clips were caught and withheld rather than played wrong. Re-running ASR on rejected clips returned the same wrong words, confirming the voice as the source.',
        zh: '2026 年 12 月 1 日的一次 10 段实测中，核对层拦截并跳过了 2 段读错词的音频。对被拒音频重复转写仍得到同样的错词，说明问题出在语音合成端而非识别误判。',
      },
    },
    {
      kind: 'figure',
      src: '/work/spokely/teleprompter.webp',
      w: 2400,
      h: 1500,
      alt: {
        en: 'The dark-mode rehearsal teleprompter showing the six-group prosody score in large type, with top controls for font size (90%), target duration (0:18), mirror mode, fullscreen, cue toggle and Start button, and a footer stating that rehearsal sends no requests.',
        zh: '深色背景的排练提词器视图，居中大字显示六组韵律谱。顶栏带字号缩放（90%）、目标时长（0:18）、镜像、全屏、提示开关与开始按钮，底栏注明排练模式不发送网络请求。',
      },
      caption: {
        en: 'Rehearsal teleprompter mode. Scrolling pace derives directly from the speaker’s target duration, cues can be toggled off as the script becomes familiar, and no network calls fire during rehearsal.',
        zh: '排练提词器模式。滚动速度按设定的目标时长自动换算，读熟后可一键关闭韵律提示。排练全程在本地运行，不产生任何网络请求。',
      },
    },
    {
      kind: 'prose',
      heading: { en: 'Designing around counter-evidence', zh: '把反证写进界面' },
      body: {
        en: [
          'Alongside the codebase, Spokely publishes four literature notes covering 176 references plus a 40-paper 2023–2026 recency audit. The audit surfaced five counter-findings that changed product claims and UI controls rather than sitting passively in a bibliography.',
          'Quamer et al. (2025) showed that segmental accuracy can outweigh prosody for comprehensibility, so the studio states clearly that it does not fix individual sounds. Maindidze and Randall (2025) found a standard-accent hiring advantage (d = 0.46) not moderated by comprehensibility, so Spokely refuses to promise that clearer delivery removes bias.',
          'Wang and Sun (2026) found that 39.6% of LLM pronunciation ratings gave internally coherent reasoning for a wrong verdict, which motivated the low-confidence question mark and the one-click alternative reading. Pataca et al. (2023) and Fischer et al. (2026) showed dense visual cues can hurt readability, driving progressive layer toggles rather than dumping all six layers at once.',
        ],
        zh: [
          '代码之外，仓库还公开了四份研究笔记，收录 176 篇文献与 40 篇 2023–2026 年时效审计论文。其中的五项反证直接改写了界面与产品边界，并没有只留在参考文献列表里。',
          'Quamer et al.（2025）发现音段准确度对可理解度的影响有时超过韵律，所以工作台明确写明它不纠正单个音素。Maindidze & Randall（2025）在招聘面试元分析中测出标准口音优势（d = 0.46）并不随可理解度消失，因此页面拒绝宣称说得清楚就能消除偏见。',
          'Wang & Sun（2026）指出，大模型发音反馈里有 39.6% 的判断推理自洽但结论错误，这直接催生了谱面上的小问号提示与一键换读法。Pataca et al.（2023）和 Fischer et al.（2026）表明视觉标记过多反而拉低可读性，因此所有记号默认支持分层开关。',
        ],
      },
    },
    {
      kind: 'figure',
      src: '/work/spokely/research-counter.webp',
      w: 2400,
      h: 1955,
      alt: {
        en: 'The dark counter-evidence section on spokely.z-chen.dev/research displaying five numbered counter-findings (Quamer et al. 2025, Maindidze & Randall 2025, Wang & Sun 2026, Pataca et al. 2023 and Fischer et al. 2026, Thomson & Derwing 2026 and Levis 2024) with DOI links and bottom disclosures on synthetic voice hierarchies and accent reduction.',
        zh: '线上研究页的反证板块，以深色卡片列出五项带 DOI 链接的反证文献，底部附合成语音口音层级与口音矫正项目风险的公开说明。',
      },
      caption: {
        en: 'The live counter-evidence section on spokely.z-chen.dev/research. Each claim boundary links directly to the publisher DOI so a reader can check the paper rather than take the design rationale on trust.',
        zh: '线上研究页的「研究不支持什么」板块。每条边界说明都附有出版社 DOI 链接，方便读者直接核查原文，不必轻信设计者的单方表述。',
      },
    },
    {
      kind: 'evidence',
      heading: { en: 'Empirical status', zh: '实证进展' },
      intro: {
        en: [
          'Spokely is a shipped open-source system and a documented design hypothesis. Structural invariants and audio verification have been tested against real providers, while human expert annotation and listener comprehensibility studies have not yet run.',
        ],
        zh: [
          'Spokely 是已上线开源的工具，同时仍是一项待实证检验的设计假设。系统不变量与示范音核对已完成实模验证，专家标注基准和听者可理解度实验尚未开展。',
        ],
      },
      items: [
        {
          label: { en: 'Hosted studio, score engine, teleprompter & exports', zh: '线上工作台、谱面引擎、提词器与导出' },
          state: 'shipped',
          detail: {
            en: 'Deployed at spokely.z-chen.dev under MIT (Next.js 16, React 19, TypeScript, Tailwind CSS 4). Verified by 136 Vitest unit tests and 29 mocked Playwright e2e tests; no server-side script database and explicit per-instance rate limits.',
            zh: '已按 MIT 协议部署于 spokely.z-chen.dev（Next.js 16、React 19、TypeScript、Tailwind CSS 4）。通过 136 个 Vitest 单元测试与 29 个 Playwright 端到端测试，无服务端稿件库，内置单实例限流。',
          },
        },
        {
          label: { en: 'Six-run annotation invariant check', zh: '六轮实模标注不变量核验' },
          state: 'piloted',
          detail: {
            en: 'Three scripts across two presets verified 6/6 exact token reconstruction, 0 function-word group endings, 0 function-word nuclei, 0 invalid links and 0 fallbacks in 1.9–3.5 s. Checks structural plausibility, not a human gold standard.',
            zh: '3 篇讲稿配 2 套预设，6 轮全部通过原文精确还原，功能词结尾、功能词调核、无效连读和离线兜底均为 0，耗时 1.9–3.5 秒。该检查仅验结构合理性，不等同专家基准。',
          },
        },
        {
          label: { en: 'ASR-verified reference playback calibration', zh: '示范音 ASR 逐词核对校准' },
          state: 'piloted',
          detail: {
            en: 'Word-level verifier calibrated on 22 real MiMo transcripts; a 10-clip real run withheld 2 mispronounced clips rather than playing wrong words. Per-group TTS stress and tone prompts remain non-deterministic.',
            zh: '逐词核对器基于 22 份真实 MiMo 转写校准；10 段实测成功拦截并跳过了 2 段读错词的音频。单组重音与语调提示受模型限制仍非确定性生效。',
          },
        },
        {
          label: { en: 'Expert annotation benchmark (20–30 scripts)', zh: '专家标注基准（20–30 篇讲稿）' },
          state: 'designed',
          detail: {
            en: 'Protocol specified in the repository research notes to compare system boundaries, nuclei, weak forms and links against expert phoneticians; not yet run.',
            zh: '仓库研究笔记已写明评测方案，拟对照语音专家标注测算意群边界、调核、弱读与连读的准确率与召回率，目前尚未实施。',
          },
        },
        {
          label: { en: 'Within-subject read-aloud listener study', zh: '被试内朗读与听者可理解度实验' },
          state: 'planned',
          detail: {
            en: 'Planned within-subject comparison across plain text, structure plus focus, and full flow measuring listener comprehensibility, fluency and cognitive load. No comprehensibility gain is claimed beforehand.',
            zh: '计划对比同一批说话人在纯文本、意群加调核与完整语流三种条件下的听者可理解度、流利度与认知负荷。实验完成前不作任何效果宣称。',
          },
        },
      ],
    },
    {
      kind: 'refs',
      heading: { en: 'Selected references', zh: '核心参考文献' },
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
