import type { L, Paragraphs } from './types';

export const ABOUT_LEDE: Paragraphs = {
  en: [
    'I study translation at one university and computer science at another.',
    'AI went mainstream while I was taking both degrees, and each gave me a different lens on it. Translation trains me to read what people mean and notice where a phrase fails them. Computer science lets me open the software and see what the model actually did.',
  ],
  zh: [
    '我在两所大学读双学位，一边学翻译，一边学计算机科学。',
    '本科这几年正好赶上 AI 普及，两个专业让我从两头看这件事。翻译教我读懂人的意图，留意一句话什么时候没落到位；计算机让我能直接打开系统，看清模型究竟做了什么。',
  ],
};

export const ABOUT_BODY: { heading: L; body: Paragraphs }[] = [
  {
    heading: { en: 'Where the questions started', zh: '问题是从哪来的' },
    body: {
      en: [
        'In 2024 I was studying data structures and translation theory while teaching Cambridge KET to two small primary classes. Putting together a week of practice meant hunting through past papers, rewriting items and guessing the difficulty, and it still took hours. Past papers ran thin, and standard topics rarely kept nine-year-olds reading.',
        'A language model can write a plausible worksheet in seconds, yet I still spent the evening fixing the same faults. That pushed me onto a concrete question: *which judgements in that loop have to stay mine*, and which can safely go to code or a model? Because almost nobody logs that split, I built PaperCraft to record it.',
        'Translation classes raised a parallel puzzle. People credit human translators with "cultural sensitivity" without saying how to observe it. Audiovisual titles gave me a clean probe: once each rendering is coded by the cultural schema operation it performs, human transcreation and model defaults can be compared with evidence.',
      ],
      zh: [
        '2024 年，我一边上数据结构和翻译理论课，一边带两个小学剑桥 KET 小班。每周备课都要花几个小时翻真题、改题目、估难度。即便如此，真题还是越用越少，现成话题也很难让小学生读进去。',
        '语言模型几秒就能吐出一份像模像样的练习，可我晚上照样得一处一处改，每周改的还差不多。我开始想一个具体的问题，备课流程里**到底哪些判断必须留给人**，哪些可以交给程序或模型？很少有人真的去记这笔账，于是我写了 PaperCraft 把它记下来。',
        '翻译课上也碰到了类似的难题。大家常说人工译者更有文化敏感度，却很少说明怎么观测。影视片名正好能把这件事做实：把每一条译名按它处理的文化图式分类编码后，人工译创和模型默认输出的差别就能摆在桌面上比。',
      ],
    },
  },
  {
    heading: { en: 'How I work', zh: '我习惯怎么做事' },
    body: {
      en: [
        'Most of my projects start by turning a loose phrase into something countable. "Teacher effort", "item quality" and "cultural sensitivity" get argued about endlessly until someone defines what counts as evidence and builds an instrument to capture it.',
        'I build those instruments end to end on my own: authentication, database schemas, LLM routing with typed repair, Word and PDF export, deployment. Research software only collects honest data if real people can stand using it, so engineering is part of the method. In summer 2026 I used the same stack at a listed manufacturer, deploying quantised models on its internal network.',
        'Outside code, I have written for general readers for six years: technology essays with six-figure readerships, etymology notes, alumni profiles and a short film. Writing for non-specialists keeps my claims honest and forces every argument to stand on plain evidence.',
      ],
      zh: [
        '我的项目大多从一件事起步，把说不清的概念变成能记录的指标。「教师投入」「题目质量」「文化敏感度」大家天天聊，但只有先想清楚什么算证据，再做出记录工具，讨论才落得下来。',
        '这些研究工具我都自己从头搭到上线，包括身份认证、数据库设计、带类型修复的大模型路由、Word 与 PDF 导出和部署。软件必须先够好用，才收得到真实数据，所以我把工程实现当成研究方法的一部分。2026 年夏天，我也用这套手艺帮一家上市制造企业在内网部署了量化大模型。',
        '写代码之外，我面向大众写了六年文章，有阅读量破十万的科技专栏、词源随笔、校友特稿，还拍过一部短片。给外行写东西逼着我把话说直、把证据摆齐，不靠术语糊弄读者。',
      ],
    },
  },
  {
    heading: { en: 'What I want to keep working on', zh: '想继续深入的方向' },
    body: {
      en: [
        'The thread running through my work is human-centred human–AI interaction. I design interfaces and harnesses for working and learning with AI and agents, and I look closely at how people adapt when a model enters their craft. What the model outputs matters; what the person decides, verifies and learns matters just as much.',
        'Good work in this area needs software that holds up in practice and studies that test it cleanly. Building PaperCraft, Spokely and the title-translation harnesses taught me how to turn a research question into a running tool. Next I want to go deeper into measurement, experimental design and analysing learning data at scale.',
      ],
      zh: [
        '把这些项目串起来的主线，是以人为本的人机交互。我设计让人与 AI、agent 一起工作和学习的界面与约束框架，也观察模型介入后人的工作习惯会怎么变。模型能产出什么固然重要，人在过程里决定了什么、核查了什么、学到了什么，同样重要。',
        '这个方向需要两只脚走路，一边是能真正用起来的软件，一边是经得起推敲的实验。做完 PaperCraft、Spokely 和片名译创框架后，我已经习惯把研究问题落成可运行的工具。接下来我想在测量方法、实验设计和大规模学习数据分析上扎得更深。',
      ],
    },
  },
];

export const CURRENTLY: L<string[]> = {
  en: [
    'PaperCraft concluded in November 2026 after a two-teacher pilot and final report, and I am now preparing a manuscript for *IEEE Transactions on Learning Technologies*.',
    'Released Spokely (spokely.z-chen.dev, MIT), an open-source prosody score studio that marks spoken rhythm without changing a word, paired with ASR-verified audio and a public counter-evidence audit.',
    'My GDUFS thesis, *Grounded Transcreation of Chinese Audiovisual Titles: Corpus Evidence, Multimodal Co-text and an LLM Harness* (supervised by Prof. Chen Lang), passed proposal review in November 2026 and now enters stratified corpus coding.',
    'Coding our 100-pair English–Chinese film-title corpus with a three-person team under the cognitive-schema manual.',
    'Reading on evidence-centred design, item response theory and Best–Worst Scaling in reception research.',
  ],
  zh: [
    'PaperCraft 于 2026 年 11 月完成两位教师试点并提交结题报告，论文手稿拟投 *IEEE TLT*。',
    '开源上线英语韵律乐谱工作室 Spokely（spokely.z-chen.dev，MIT），不改原稿一字即可排版语调与停顿，配有经 ASR 核对的示范音与反证边界。',
    '广外本科毕业论文《有据可依的影视剧片名译创》（陈朗教授指导）已于 2026 年 11 月通过开题，完成初筛与记忆探测后正推进分层编码。',
    '和三人课题组对照三层认知图式手册，推进 100 对中英电影片名语料的编码工作。',
    '研读以证据为中心的设计（ECD）、项目反应理论（IRT）和受众研究中的最佳与最差量表（Best–Worst Scaling）。',
  ],
};
