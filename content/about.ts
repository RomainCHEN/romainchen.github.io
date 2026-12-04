import type { L, Paragraphs } from './types';

export const ABOUT_LEDE: Paragraphs = {
  en: [
    'I study translation at one university and computer science at another.',
    'AI went mainstream halfway through both degrees, and each discipline trained a different eye. Translation taught me to read intent and catch where a line falls flat. Computer science lets me open the software and see what the model actually produced.',
  ],
  zh: [
    '我在两所大学读双学位，一边学翻译，一边学计算机科学。',
    '本科这几年正好赶上大模型普及，两个专业让我习惯从两头看同一个问题。翻译训练我读懂人的意图，察觉一句话什么时候没落到位；计算机让我能直接拆开软件，看清模型究竟输出了什么。',
  ],
};

export const ABOUT_BODY: { heading: L; body: Paragraphs }[] = [
  {
    heading: { en: 'Where the questions started', zh: '问题是从哪来的' },
    body: {
      en: [
        'In 2024 I was taking data structures and translation theory while teaching Cambridge KET to two small primary classes.',
        'Building a week of practice meant combing past papers, rewriting items and guessing their difficulty, and it still ate entire evenings. A language model drafts a tidy worksheet in seconds, yet I spent just as long fixing the same mistakes every week. That left one concrete question: *which judgements in that loop must stay with the teacher*, and which belong to code or a model? Almost nobody records that boundary, so I built PaperCraft to log it.',
        'Translation seminars raised a twin puzzle. People credit human translators with "cultural sensitivity" without saying what to look for. Audiovisual titles gave me a clean test case: once each rendering is coded by the cultural-schema operation it performs, human transcreation and model defaults can be compared on open evidence.',
      ],
      zh: [
        '2024 年，我一边修数据结构和翻译理论，一边带两个小学剑桥 KET 小班。',
        '那时候每周备课都要花掉大半晚，翻真题、改题目、估难度，现成话题也很难让小学生读进去。换用大模型后，几秒就能拿到一份像模像样的练习，可我晚上照样得一处一处返工，而且错在同样的地方。我开始琢磨备课里**哪些判断必须留给教师**，哪些适合交给程序或模型。很少有人认真记下这条分工线，我就写了 PaperCraft 把它记下来。',
        '翻译课上也遇到了相似的问题。大家常夸人工译者有文化敏感度，却少有办法把它观测出来。影视片名正好能把这件事做实，只要把每条译名按它处理的文化图式归类编码，人工译创和模型默认输出的差距就能摊在桌面上比。',
      ],
    },
  },
  {
    heading: { en: 'How I work', zh: '我习惯怎么做事' },
    body: {
      en: [
        'Most of my projects begin by turning a loose phrase into something countable.',
        '"Teacher effort", "item quality" and "cultural sensitivity" stay circular arguments until someone defines what counts as evidence and builds an instrument to record it. I build those instruments end to end myself: authentication, database schemas, LLM routing with typed repair, Word and PDF export, and deployment.',
        'Research software only captures honest behaviour if real people can stand using it, so engineering is part of the method. In summer 2026 I took the same stack into a listed manufacturer, deploying quantised models on its internal network. Outside code, six years of writing for general readers (technology essays with six-figure readerships, etymology notes, alumni profiles and a short film) keep my arguments plain and grounded.',
      ],
      zh: [
        '我的项目大多从同一件事开始，把模糊的词变成可记录的事实。',
        '「教师投入」「题目质量」「文化敏感度」大家天天挂在嘴边，可只有先定好什么算证据、再做出记录工具，讨论才落得下来。这些研究工具我都自己从头搭到上线，涵盖身份认证、数据库设计、带类型修复的模型路由、Word 与 PDF 导出和部署。',
        '软件先得真正好用，才能收到真实数据，所以我一直把工程实现当成研究方法的一部分。2026 年夏天，我也用这套架构帮一家上市制造企业在内网部署了量化大模型。写代码之外，我面向大众写了六年文章，有阅读破十万的科技专栏、词源随笔、校友特稿，还拍过一部短片。给外行写作逼着我把话说直、把证据摆齐，不拿术语唬人。',
      ],
    },
  },
  {
    heading: { en: 'What I want to keep working on', zh: '想继续深挖的方向' },
    body: {
      en: [
        'The thread across all five projects is human-centred human–AI interaction.',
        'I design interfaces and harnesses for working and learning with AI and agents, and watch closely how people adapt when a model enters their craft. Model output is only half the picture; what the person decides, checks and retains matters just as much.',
        'Good work here walks on two legs: software sturdy enough for real use, and studies clean enough to test it. Building PaperCraft, Spokely and the title-translation harnesses taught me how to turn a research question into a running tool. Next I want to go deeper into measurement, experimental design and learning data at scale.',
      ],
      zh: [
        '把这五个项目串在一起的主线，是以人为本的人机交互。',
        '我设计让人与 AI、agent 一起工作和学习的界面与约束框架，也留意模型进入之后，人的做法和判断会怎么变。模型产出什么固然重要，人在过程里决定了什么、核对了什么、真正学会了什么，分量一点不轻。',
        '这个方向得靠两条腿走路，一边是经得住日常使用的软件，一边是经得起检验的实验。做完 PaperCraft、Spokely 和片名译创框架后，我已经习惯把研究问题落成能跑起来的工具。接下来，我想在测量方法、实验设计和大规模学习数据分析上扎得更深。',
      ],
    },
  },
];

export const CURRENTLY: L<string[]> = {
  en: [
    'PaperCraft concluded in November 2026 after a two-teacher pilot and final report; the manuscript (*Teacher-in-the-Loop LLM Exercise Authoring for Cambridge KET and PET*) is in preparation for *IEEE TLT*.',
    'Released Spokely (spokely.z-chen.dev, MIT), an open-source prosody studio that lays spoken rhythm over an English script without changing a word, complete with ASR-verified audio and a public counter-evidence audit.',
    'Passed the November 2026 proposal review for my GDUFS B.A. thesis, *Grounded Transcreation of Chinese Audiovisual Titles* (supervised by Prof. Chen Lang), and am now moving into stratified corpus coding.',
    'Coding our 100-pair English–Chinese film-title corpus with a three-person team under the cultural-schema manual.',
    'Reading on evidence-centred design, item response theory and Best–Worst Scaling for reception studies.',
  ],
  zh: [
    'PaperCraft 已于 2026 年 11 月完成两位教师试点并结题，手稿《面向剑桥 KET 与 PET 考试的人在回路大模型出题》拟投 *IEEE TLT*。',
    '开源上线英语韵律乐谱工作室 Spokely（spokely.z-chen.dev，MIT），不改原稿一字即可排出语调与停顿，附带经 ASR 核对的示范音与公开反证边界。',
    '广外本科毕业论文《有据可依的影视剧片名译创》（陈朗教授指导）已于 2026 年 11 月通过开题，完成初筛与记忆探测后正推进分层编码。',
    '和三人课题组一起对照三层认知图式手册，推进 100 对中英电影片名语料的正式编码。',
    '研读以证据为中心的设计（ECD）、项目反应理论（IRT）与受众研究中的最佳与最差量表（Best–Worst Scaling）。',
  ],
};
