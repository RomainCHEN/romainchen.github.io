import type { L, Paragraphs } from './types';

export const ABOUT_LEDE: Paragraphs = {
  en: [
    'I study translation at one university and computer science at another.',
    'AI went mainstream halfway through both degrees. Translation trained me to read intent and catch where a line falls flat; computer science lets me open the software and see what the model actually produced.',
  ],
  zh: [
    '我在两所大学读双学位，一边学翻译，一边学计算机科学。',
    '本科正好赶上大模型普及。翻译训练让我读懂意图、察觉哪句话没落到位；计算机让我能拆开软件，看清模型究竟输出了什么。',
  ],
};

export const ABOUT_BODY: { heading: L; body: Paragraphs }[] = [
  {
    heading: { en: 'Where the questions started', zh: '问题从哪来' },
    body: {
      en: [
        'In 2024 I was taking data structures and translation theory while teaching Cambridge KET to two primary classes.',
        'Weekly prep meant combing past papers and rewriting items by hand. An LLM wrote a tidy worksheet in seconds, yet I still spent evenings fixing the same slips. That raised one question: *which judgements must stay with the teacher*, and which belong to code? Almost nobody logs that boundary, so I built PaperCraft to record it.',
        'Translation seminars posed a twin puzzle. People credit human translators with “cultural sensitivity” without saying how to observe it. Audiovisual titles gave me a clean probe: once each rendering is coded by cultural-schema operation, human transcreation and model defaults can be compared on evidence.',
      ],
      zh: [
        '2024 年，我一边修数据结构和翻译理论，一边带两个小学剑桥 KET 班。',
        '每周备课都要翻真题、改题目、估难度。换用大模型后，几秒就能拿到练习初稿，可我晚上照样在反复修同样的错。我开始想，备课里**哪些判断必须留给教师**，哪些可以交给程序？很少有人记这笔账，我就写了 PaperCraft 把它记下来。',
        '翻译课上也遇到类似问题。大家常夸人工译者有文化敏感度，却少有办法观测。影视片名能把这件事做实，只要把每条译名按文化图式操作编码，人工译创和模型默认输出的差距就能摊开来比。',
      ],
    },
  },
  {
    heading: { en: 'How I work', zh: '做事习惯' },
    body: {
      en: [
        'Most of my projects begin by turning a loose phrase into something countable.',
        '“Teacher effort”, “item quality” and “cultural sensitivity” stay circular until someone defines the evidence and builds a tool to log it. I build those tools end to end: auth, database schemas, LLM routing with typed repair, Word and PDF export, and deployment.',
        'Research software only captures honest behaviour if people can stand using it, so engineering is part of the method. In summer 2026 I used the same stack at a listed manufacturer, deploying quantised models on its internal network. Since 2017 I have written for the public: four technology articles on sspai, a Chinese technology publication, have over 180,000 cumulative reads; I also keep a WeChat column on English etymology, write alumni features and have made a short film. That habit keeps my claims plain and my evidence in view.',
      ],
      zh: [
        '我的项目大多从同一件事起步，把说不清的词变成可记录的事实。',
        '「教师投入」「题目质量」「文化敏感度」只有先定好证据口径、再做出记录工具，讨论才落得下来。这些工具我都从头搭到上线，涵盖认证、数据库、带类型修复的模型路由、Word 与 PDF 导出和部署。',
        '软件先得真正好用，才能收到真实数据，工程实现本身就是研究方法。2026 年夏天，我也用这套架构帮一家上市制造企业在内网部署了量化大模型。写代码之外，我自 2017 年起在少数派发表科技文章（四篇累计阅读超过 18 万），在公众号写英语词源随笔，也写过校友特稿、拍过一部短片。面向大众写作让我一直把话说直、把证据摆齐。',
      ],
    },
  },  {
    heading: { en: 'What comes next', zh: '接下来的方向' },
    body: {
      en: [
        'The thread across all five projects is human-centred human–AI interaction.',
        'I build interfaces and harnesses for working and learning with AI and agents, and watch how people adapt when a model enters their craft. What the model outputs matters; what the person decides, checks and learns matters just as much.',
        'Good work here pairs software sturdy enough for real use with studies clean enough to test it. Building PaperCraft, Spokely and the title-translation harnesses taught me to turn questions into running tools; next I want to go deeper into measurement, experimental design and learning data at scale.',
      ],
      zh: [
        '把五个项目串起来的主线，是以人为本的人机交互。',
        '我设计让人与 AI、agent 一起工作和学习的界面与约束框架，也观察模型介入后人的判断和习惯怎么变。模型产出什么固然重要，人在过程里决定了什么、核对了什么、学会了什么，分量一样重。',
        '这个方向靠两条腿走路，一边是经得住日常使用的软件，一边是经得起检验的实验。做完 PaperCraft、Spokely 和片名译创框架后，我想在测量方法、实验设计和大规模学习数据分析上扎得更深。',
      ],
    },
  },

];

export const CURRENTLY: L<string[]> = {
  en: [
    'PaperCraft concluded in November 2026 after a two-teacher pilot and final report; the manuscript is drafted, targeting *IEEE TLT*.',
    'Passed the November 2026 proposal review for my GDUFS B.A. thesis (supervised by Prof. Chen Lang) and am starting stratified corpus coding ahead of an April 2027 defence.',
    'Reading on evidence-centred design, item response theory and Best–Worst Scaling in reception studies.',
    'Coding our 100-pair English–Chinese film-title corpus with two co-authors under the cultural-schema manual toward an inter-coder reliability check.',
    'Spokely is live under MIT (spokely.z-chen.dev); the 20–30-script phonetician benchmark protocol is written and awaiting evaluation.',
  ],
  zh: [
    'PaperCraft 已于 2026 年 11 月完成两位教师试点与结题报告，论文手稿已成稿，拟投 *IEEE TLT*。',
    '广外本科毕业论文（陈朗教授指导）已于 2026 年 11 月通过开题，正启动分层语料编码，计划 2027 年 4 月答辩。',
    '正在研读以证据为中心的设计（ECD）、项目反应理论（IRT）与受众研究中的最佳-最差标度法（Best–Worst Scaling）。',
    '正与两位合作者对照文化图式手册推进 100 对中英电影片名语料编码，准备开展信度检验。',
    'Spokely 已按 MIT 协议上线（spokely.z-chen.dev），20 至 30 篇讲稿的语音专家标注基准方案已定，尚未实施。',
  ],
};
