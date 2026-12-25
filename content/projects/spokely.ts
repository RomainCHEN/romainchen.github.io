import type { Project } from '../types';

/**
 * Spokely. Open-source English prosody score studio (MIT).
 *
 * Evidence discipline: deployed and open-sourced at spokely.z-chen.dev,
 * backed by 589 Vitest unit tests, 121 Playwright e2e tests (6 axe tests), a six-run
 * invariant check, and an ASR verifier calibrated on 22 real MiMo transcripts.
 * No expert benchmark or listener comprehensibility study has run yet.
 */
export const spokely: Project = {
  slug: 'spokely',
  index: '03',
  title: 'Spokely',
  titleZh: 'Spokely',
  subtitle: {
    en: 'A readable prosody score over your English script, without changing a word',
    zh: '不改动原稿一字，把英文讲稿排成一眼能跟着读的标注稿',
  },
  blurb: {
    en: 'An open-source Next.js studio (MIT) that lays breath groups, focus, weak forms, links and pitch contours over your own script, paired with ASR-verified audio and a public counter-evidence audit.',
    zh: '给英文讲稿做朗读标注的开源网页工具（MIT 许可），帮助非母语者看清意群、重音、弱读和连读。原稿一字不改，标注直接画在讲稿上；示范音均用语音识别逐词核对，相关反证文献也一并公开。',
  },
  period: { en: 'Nov to Dec 2026 · Shipped', zh: '2026 年 11 月至 12 月 · 已上线' },
  role: {
    en: 'Sole developer and notation design',
    zh: '独立开发与记谱设计',
  },
  did: {
    en: [
      'Developed the whole open-source repository on my own.',
      'Maintain the hosted beta and serve as its data controller.',
      'Wrote the research notes, verified every reference DOI, and completed the recency audit.',
    ],
    zh: [
      '独立完成开源仓库的全部开发。',
      '担任线上托管测试版的维护者与数据控制者。',
      '撰写研究笔记，核对全部文献 DOI，完成时效审计。',
    ],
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
    after: 'How do you show rhythm without scoring accents?',
    thumb: { src: '/work/spokely/cover-thumb.webp', w: 1248, h: 936 },
    alt: {
      en: 'The Spokely studio on a warm-paper canvas: the 37-word English script and four delivery presets labelled by evidence tier on the left, and the six-group prosody score with layer toggles, playback speed control, rehearsal and export buttons, and notation legend on the right.',
      zh: '暖纸色调的 Spokely 工作台：左侧为 37 词英文讲稿与四套带证据等级标签的预设，右侧为分成六个意群的标注稿、图层开关、语速控制、提词排练、导出按钮及记谱图例。',
    },
  },
  film: {
    src: '/work/spokely/promo-web.mp4',
    poster: '/work/spokely/promo-poster.webp',
    title: { en: 'Spokely, a 43-second film', zh: 'Spokely 43 秒短片' },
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
    line: {
      en: 'The model marks prosody without changing a word. Delivery stays with the speaker.',
      zh: '模型只标韵律，不改一字；用词与开口表达都留给讲者。',
    },
    figure: '6 / 6',
    stat: {
      en: 'live runs reconstructed scripts verbatim',
      zh: '实模原文精确还原',
    },
    fact: {
      en: 'live-model runs across three scripts and two presets returned the script word for word',
      zh: '轮实模核验全部一字不差地还原原稿（3 篇讲稿 × 2 套预设）',
    },
  },
  facts: [
    {
      label: { en: 'Invariant', zh: '核心不变量' },
      value: {
        en: 'Index-only output; client token-reconstruction check',
        zh: '只返回词下标；客户端逐词校验还原',
      },
    },
    {
      label: { en: 'Notation', zh: '记谱预设' },
      value: {
        en: '6 layers, 4 presets (evidence tiers B / C / D)',
        zh: '6 个图层，4 套预设（证据等级 B / C / D）',
      },
    },
    {
      label: { en: 'Audio', zh: '示范音' },
      value: {
        en: 'Four MiMo voices, 0.85–1.5×, ASR word check',
        zh: '四个 MiMo 参考音色，0.85–1.5× 调速，ASR 逐词核对',
      },
    },
    {
      label: { en: 'Tests', zh: '工程测试' },
      value: {
        en: 'MIT; 589 unit, 121 e2e, 6 live runs',
        zh: 'MIT 开源；589 单元、121 端到端、6 轮实模核验',
      },
    },
  ],
  featured: true,
  sections: [
    {
      kind: 'lede',
      body: {
        en: [
          'Plain text hides how spoken English compresses, links and shifts pitch across short breath groups, so speakers who know every word still sound recited.',
          'Spokely (spokely.z-chen.dev, MIT) lays a readable prosody score over your script while keeping every word, punctuation mark and accent intact.',
        ],
        zh: [
          '纯文本看不出英语口语里的意群切分、弱读、连读和音高起伏，不少认识每个词的非母语者一开口还是像照着念稿。',
          'Spokely（spokely.z-chen.dev，MIT）直接把韵律排在原稿上，不动一字一标点，也不给口音打分。',
        ],
      },
    },
    {
      kind: 'metrics',
      heading: { en: '4 checks across code, live runs and literature', zh: '4 组代码、实模与文献核验数字' },
      items: [
        {
          value: '6 / 6',
          label: { en: 'live runs passed exact token reconstruction', zh: '轮实模核验全部通过原文还原' },
          note: { en: '0 violations, 0 fallbacks', zh: '零违规、零离线兜底' },
        },
        {
          value: '1.9–3.5',
          unit: { en: 's', zh: '秒' },
          label: { en: 'streaming latency on 55–113 word scripts', zh: '55 至 113 词讲稿流式标注耗时' },
          note: {
            en: 'a repeat request with the same script and settings can reuse the stored result instead of calling the model again',
            zh: '同一稿件、同样设置再次标注时，可以直接复用已存结果，不再调用模型',
          },
        },
        {
          value: '589 + 121',
          label: { en: 'automated Vitest unit and Playwright e2e tests', zh: '项自动化测试（单元 + 端到端）' },
          note: { en: 'including 6 axe accessibility checks', zh: '含 6 项 axe 无障碍检查' },
        },
        {
          value: '176 + 40',
          label: { en: 'references in research notes and recency audit', zh: '篇文献收入研究笔记与时效审计' },
          note: { en: '5 counter-findings in UI', zh: '5 项反证写入界面' },
        },
      ],
    },
    {
      kind: 'prose',
      heading: { en: 'How do you show rhythm without scoring accents?', zh: '不评口音，怎么标出说话节奏？' },
      body: {
        en: [
          'The score encodes tonality, tonicity and tone (Wells, 2006; Brazil, 1997; Gilbert, 2008), and each breath group carries at most two peaks: a nucleus and an optional earlier anchor (Fischer et al., 2026; Skarnitzl, 2026). A group is one breath: usually 4–12 words, never more than 14, cut only at clause and punctuation boundaries.',
          'One line is one sentence, so a sentence reads in one go; a faint bar between groups marks where to breathe, and a long sentence wraps inside its line. Contours sit under the nucleus, and whitelisted clitics (*I’m a*) join visually without altering tokens or spacing (Wynne et al., 2017; Zingler, 2022).',
        ],
        zh: [
          '谱面标出意群边界、调核落点和音高走向（Wells, 2006）。一个意群就是一口气，通常 4 到 12 个词，最多 14 个，只在从句和标点处切开；参照视觉韵律研究，每组最多标一个调核和一个靠前的次峰。',
          '一行就是一句话，读的时候不必在半句处断开；意群之间用很淡的竖线标出换气处，长句在行内自然折行。语调线落在调核下方，像 *I’m a* 这类合读词只加细弧，不改动底层词元与空格。',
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
        zh: 'Spokely 标注稿面板特写：含谱面与纯文本切换、六个图层开关、播放与 1× 语速按钮、六组带语调线和连读弧线的意群，以及底部图例。',
      },
      caption: {
        en: 'Score panel with six independent layer toggles.',
        zh: '六个韵律图层均可单独开关。',
      },
    },
    {
      kind: 'table',
      heading: { en: 'Six score marks and their code guards', zh: '六类谱面记号与程序规则' },
      head: [
        { en: 'Mark on the page', zh: '页面记号' },
        { en: 'Spoken action', zh: '对应读法' },
        { en: 'Code guard', zh: '程序守护' },
      ],
      rows: [
        [
          { en: 'Bold word + contour', zh: '加粗词与语调线' },
          { en: 'Nucleus: main pitch movement lands here', zh: '调核，主要音高变化落在此词' },
          { en: 'Normaliser and audit block function-word nuclei', zh: '修复与审计共同拦截功能词调核' },
        ],
        [
          { en: 'Hollow dot underneath', zh: '词下空心小圆点' },
          { en: 'Anchor: lighter lift on an earlier peak', zh: '次峰，在调核前做较轻抬升' },
          { en: 'Capped at two peaks; anchor precedes nucleus', zh: '每组最多两峰，次峰位于调核之前' },
        ],
        [
          { en: 'Small grey word', zh: '缩小浅灰色词' },
          { en: 'Weak form: read lighter and faster', zh: '弱读词，读得更轻、更快' },
          { en: 'Restricted to weakable function words', zh: '限定可弱读功能词表，实义词误标即告警' },
        ],
        [
          { en: 'Thin arc / clitic arc', zh: '连读弧与合读弧' },
          { en: 'Link final sound forward or fuse clitic pair', zh: '尾音连读或附着词合读' },
          { en: 'Orthographic filter and curated clitic whitelist', zh: '连读过拼写过滤，合读限白名单' },
        ],
        [
          { en: 'Faint bar between groups', zh: '意群间的淡竖线' },
          { en: 'Breathe at the thought boundary: one bar for a short pause, two for a breath, three for a beat', zh: '在意群边界换气：一道短停，两道换气，三道刻意长停' },
          { en: 'Shared pause lengths drive duration and audio gaps', zh: '同一停顿时长同步驱动预计用时与音频间隔' },
        ],
        [
          { en: 'Small ? or ! marker', zh: '行末问号或叹号' },
          { en: 'Try another reading (?), or note a skipped clip (!)', zh: '问号提示换读法，叹号提示该行示范音已跳过' },
          { en: 'Surfaces low-confidence plans and ASR blocks', zh: '标出低置信方案与 ASR 核对拦截' },
        ],
      ],
    },
    {
      kind: 'pipeline',
      heading: { en: 'Index-only annotation keeps the model from editing a single word', zh: '只返回词下标，从接口层挡住模型改动原文' },
      intro: {
        en: ['The model proposes prosody via token indices only; deterministic code protects the script and enforces structure.'],
        zh: ['模型只返回词下标，原文完整性与结构规则全部由确定性代码把关。'],
      },
      stages: [
        {
          id: '01',
          title: { en: 'Tokenise & chunk', zh: '分词与切块' },
          what: {
            en: 'Normalises whitespace only and splits scripts into <= 100-token chunks without crossing paragraphs.',
            zh: '仅规整空白字符，按句界切为不超过 100 词且不跨段的文本块。',
          },
          why: {
            en: 'Freezing server tokens makes exact preservation verifiable end to end.',
            zh: '服务端先锁定词元数组，整条链路才可逐词核验原文不变。',
          },
        },
        {
          id: '02',
          title: { en: 'Context & index pass', zh: '摘要与下标标注' },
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
            en: 'Repairs gaps, caps groups at 14 words, picks nuclei, limits each group to two peaks and filters links.',
            zh: '修补覆盖缺口，意群上限 14 词，选调核、限两峰并过滤连读。',
          },
          why: {
            en: 'Structural invariants belong in code rather than prompt reminders.',
            zh: '结构不变量写进代码，比写进提示词更稳。',
          },
        },
        {
          id: '04',
          title: { en: 'Audit & fallback', zh: '结构审计与兜底' },
          what: {
            en: 'Flags bad boundaries or nuclei for targeted review; timed-out chunks fall back to offline rules.',
            zh: '标出非法边界与调核触发定向复核，超时块单独回退到离线规则。',
          },
          why: {
            en: 'Provider errors degrade one paragraph cleanly instead of breaking the script.',
            zh: '接口异常只影响局部段落，不中断整稿也不捏造文字。',
          },
        },
        {
          id: '05',
          title: { en: 'Client check', zh: '客户端逐词校验' },
          what: {
            en: 'Streams NDJSON per paragraph, then checks every flattened token against a fresh tokenisation before render.',
            zh: '按段流式下发 NDJSON，渲染前展开全部词元与原稿重新分词逐一比对。',
          },
          why: {
            en: 'First lines appear fast while zero-alteration stays enforced in the browser.',
            zh: '首屏响应快，同时在浏览器渲染前守住一字不改。',
          },
        },
      ],
    },
    {
      kind: 'prose',
      heading: { en: 'Timed pauses and ASR-checked audio', zh: '定时停顿与 ASR 核对示范音' },
      body: {
        en: [
          'Twelve repeat Xiaomi MiMo TTS probes showed that stress prompts do not reproduce reliably without a seed, so Spokely guarantees what code controls. A paragraph that fits one request is read as one clip, and the score’s own pause is inserted between clips; edge silence is trimmed (`audio-trim.ts`), and speed scales voice and pauses together from 0.85× to 1.5×. Within a clip the highlighted line follows the voice: across 50 line boundaries checked against forced alignment, the largest gap was about 0.3 s.',
          'The studio offers four reference voices: Mia and Chloe (female), Milo and Dean (male). Full-line prosody, on by default, asks the voice to stress the nucleus of every group in a line; it is a request to the voice, not a guarantee. An automated acoustic A/B on synthesized clips measured the tagged nucleus as more dominant in 21 of 30 groups (p = 0.043), at the cost of clips about 11.5% longer.',
          'TTS also misreads initialisms (*NYU*) and rare words (*prosody*); every clip passes a MiMo ASR check (`speech-verify.ts`, calibrated on 22 transcripts) before it plays. After a mismatch, retries send the plain request without tone and linking hints, at most five attempts in 50 s. On a line the voice kept misreading, Dean reading “…major at *NYU*.”, the styled request passed 0 of 3 and the plain one 4 of 5. A clip that still fails is re-read in smaller pieces, up to 12 per read, then skipped and marked `!`.',
          'Exports include a speaking score: one self-contained `.svg` that plays the reference reading line by line in a browser and highlights the current line; without audio it is still a complete printable sheet.',
        ],
        zh: [
          '12 次 MiMo TTS 复测表明，无种子时靠提示词控制重音并不稳定，所以 Spokely 只保证代码管得住的部分。段落在请求上限内就整段合成，段与段之间插入谱面标的停顿；首尾静音会裁掉，0.85–1.5× 调速时声音和停顿一起变。整段播放时，高亮的当前行跟着声音走：对照强制对齐检查 50 处句子行边界，最大误差约 0.3 秒。',
          '工作台提供四个参考音色：女声 Mia、Chloe，男声 Milo、Dean。全行韵律默认开启，请示范音在每个意群的调核上读得更突出，但这只是对合成的请求，不作保证。在一次对合成片段的自动 A/B 声学测量中，30 个意群里有 21 个的重读词更突出（p = 0.043），代价是片段平均长约 11.5%。',
          '合成音还会读错 *NYU*、*prosody* 等词，每段播放前都过 MiMo ASR 核对（基于 22 份转写校准）。对不上时，重试改发去掉语调和连读提示的朴素请求，50 秒内最多 5 次。在一条示范音反复读错的句子上（Dean 音色读「…major at *NYU*.」），原请求 3 次都没通过，朴素请求 5 次通过 4 次。仍不通过的段落拆成更小的片段重读，一次朗读最多重读 12 个片段，还不行才跳过并标叹号。',
          '导出可以选「会说话的谱」：一个自包含的 `.svg`，用浏览器打开就逐行播放示范音并高亮当前行；不带音频时，它仍是一份完整可打印的谱。',
        ],
      },
    },
    {
      kind: 'figure',
      src: '/work/spokely/teleprompter.webp',
      w: 2400,
      h: 1500,
      alt: {
        en: 'Recording of the Spokely teleprompter on the 37-word demo script: one sentence per line in large type, the reference voice playing a paragraph at a time with the spoken line highlighted, until Esc closes it.',
        zh: 'Spokely 提词器录屏：37 词示范讲稿大字显示，一行一句，示范音按段播放，正在读的行高亮，最后按 Esc 关闭。',
      },
      title: { en: 'Teleprompter with reference voice', zh: '带示范音的提词器' },
      caption: {
        en: 'The teleprompter plays the reference voice a paragraph at a time and keeps the spoken line in view.',
        zh: '提词器按段播放示范音，正在读的行高亮并留在屏幕上。',
      },
    },
    {
      kind: 'prose',
      heading: { en: '176 references, five counter-findings', zh: '176 篇文献里的五项反证' },
      body: {
        en: [
          'Alongside the code, Spokely publishes 176 references and a 40-paper 2023–2026 recency audit. Five counter-findings constrained the studio directly instead of sitting in footnotes.',
          'The UI states it does not fix individual sounds or remove accent bias, flags low-confidence plans with `?` and one-click alternatives, and exposes all six layers as opt-in toggles.',
        ],
        zh: [
          '代码之外，仓库公开了 176 篇参考文献与 40 篇 2023–2026 年时效审计文献。其中五项反证直接改写了界面与主张，没有藏进脚注。',
          '工作台写明不纠单音、不宣称消除口音偏见，用问号和一键换读法标出低置信方案，六个图层也全部做成按需开关。',
        ],
      },
    },
    {
      kind: 'table',
      heading: { en: 'What did each counter-finding change?', zh: '五项反证分别改了什么？' },
      head: [
        { en: 'Counter-finding', zh: '反证结论' },
        { en: 'Design change in Spokely', zh: '对 Spokely 的改动' },
      ],
      rows: [
        [
          { en: 'Quamer et al. (2025): segmental accuracy can outweigh prosody for comprehensibility', zh: 'Quamer et al.（2025）：音段准确度对可理解度的影响有时超过韵律' },
          { en: 'UI states it does not correct individual phonemes', zh: '界面明示不纠正单个音素' },
        ],
        [
          { en: 'Maindidze & Randall (2025): standard-accent hiring advantage (d = 0.46) persists regardless of comprehensibility', zh: 'Maindidze & Randall（2025）：招聘中的标准口音优势（d = 0.46）不随可理解度消失' },
          { en: 'Refuses to claim clearer prosody removes listener bias', zh: '不宣称说得更清楚就能消除口音偏见' },
        ],
        [
          { en: 'Wang & Sun (2026): 39.6% of LLM pronunciation verdicts gave coherent reasoning for a wrong answer', zh: 'Wang & Sun（2026）：39.6% 的大模型发音反馈推理自洽但结论错误' },
          { en: 'Added low-confidence `?` marker and one-click alternative', zh: '加入低置信问号提示与一键备选读法' },
        ],
        [
          { en: 'Pataca et al. (2023); Fischer et al. (2026): dense visual marks hurt readability', zh: 'Pataca et al.（2023）、Fischer et al.（2026）：视觉记号过密拉低可读性' },
          { en: 'Six layers toggle progressively instead of dumping all marks at once', zh: '六个韵律层全部支持按需分层开关' },
        ],
        [
          { en: 'Thomson & Derwing (2026); Levis (2024): accent-reduction claims lack ethical and empirical footing', zh: 'Thomson & Derwing（2026）、Levis（2024）：口音消除主张缺乏伦理与实证基础' },
          { en: 'Framed strictly as pre-speech layout with public DOI disclosures', zh: '界定为开口前排版辅助，并公开文献 DOI' },
        ],
      ],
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
      title: { en: 'Counter-evidence panel on spokely.z-chen.dev/research', zh: '线上研究页反证板块，每条附论文 DOI' },
      caption: {
        en: 'Five counter-findings constrained the studio directly instead of sitting in footnotes.',
        zh: '五项反证直接改写了界面与主张，没有藏进脚注。',
      },
    },
    {
      kind: 'evidence',
      heading: { en: 'Verified software, unrun human studies', zh: '已核验工程与待开展实验' },
      intro: {
        en: ['Shipped open-source software with verified structural and audio invariants; expert and listener studies have not yet run.'],
        zh: ['开源工作台已上线，结构与音频核对已实测，专家基准和听者实验尚未开展。'],
      },
      items: [
        {
          label: { en: 'Hosted studio, score engine, teleprompter & exports', zh: '线上工作台、谱面引擎、提词器与导出' },
          state: 'shipped',
          detail: {
            en: 'Live at spokely.z-chen.dev (MIT, Next.js 16); 589 unit and 121 e2e tests; a failing type check or unit test blocks every deploy, and an unstubbed live smoke test calls the real annotation and voice services; no script database.',
            zh: '部署于 spokely.z-chen.dev（MIT），589 项单元测试与 121 项端到端测试；类型检查或单元测试不通过就不能部署，另有一条不打桩的线上冒烟测试直接调用真实的标注与语音服务；无服务端稿件库。',
          },
        },
        {
          label: { en: 'Six-run annotation invariant check', zh: '六轮实模标注不变量核验' },
          state: 'piloted',
          detail: {
            en: '3 scripts × 2 presets passed 6 / 6 exact reconstruction with 0 violations in 1.9–3.5 s (not a human gold standard).',
            zh: '3 篇讲稿 × 2 套预设全部通过原文还原，零违规，耗时 1.9–3.5 秒（非专家基准）。',
          },
        },
        {
          label: { en: 'ASR-verified reference playback calibration', zh: '示范音 ASR 逐词核对校准' },
          state: 'piloted',
          detail: {
            en: 'Calibrated on 22 MiMo transcripts; 10-clip run on 1 Dec 2026 withheld 2 mispronounced clips (re-ASR confirmed TTS fault).',
            zh: '基于 22 份转写校准；2026 年 12 月 1 日 10 段实测拦截 2 段错词音频（复测确认为合成出错）。',
          },
        },
        {
          label: { en: 'Expert annotation benchmark (20–30 scripts)', zh: '专家标注基准（20–30 篇讲稿）' },
          state: 'designed',
          detail: {
            en: 'Protocol specifies phonetician comparison across boundaries, nuclei, weak forms and links; not yet run.',
            zh: '已写明对照语音专家评估边界、调核、弱读与连读的方案，尚未实施。',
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
        en: 'From 176 references and the 40-paper 2023–2026 audit in the Spokely repository.',
        zh: '节选自 Spokely 仓库公开的 176 篇文献与 40 篇 2023–2026 年审计。',
      },
    },
  ],
};
