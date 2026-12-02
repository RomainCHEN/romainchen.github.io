import type { L, Paragraphs } from './types';

export const ABOUT_LEDE: Paragraphs = {
  en: [
    'I study translation at one university and computer science at another.',
    'AI arrived in force during my undergraduate years, and the more I learned to use it, the more I could build. The two degrees let me look at it from both ends. Translation trains me to read what people mean. Computer science lets me see what the machine is actually doing.',
  ],
  zh: [
    '我在两所大学读双学位，一边学翻译，一边学计算机科学。',
    '我读本科的这几年，正好赶上 AI 爆发。我越会用它，能做成的事就越多。两个专业让我从两头看这件事。翻译教我读懂人想说什么，计算机让我看清机器到底在做什么。',
  ],
};

export const ABOUT_BODY: { heading: L; body: Paragraphs }[] = [
  {
    heading: { en: 'How I got here', zh: '研究的起点' },
    body: {
      en: [
        "In 2024 I was taking data structures and translation theory while teaching Cambridge KET to two small classes of primary students. Preparing a week's practice meant finding past papers, adapting items and assembling them into a set at the right level, and it took hours every week. Even then the difficulty was hard to pitch, past papers ran out, and the available topics rarely held a child's interest.",
        'Most teachers know these problems. The question I kept returning to was *which decisions in that process had to be mine*, and which a model could make. It can be measured, and seldom is, so I built a tool that records the answer.',
        'In translation studies, debates over machine translation often invoke human "cultural sensitivity" without defining how to observe it. Film and audiovisual titles gave me an operational lens: once each title is coded by the schema operation it performs, professional transcreation and default machine output can be compared empirically.',
      ],
      zh: [
        '2024 年，我一边上着数据结构和翻译理论课，一边带两个小学剑桥 KET 小班。每周备课都要花上几个小时，找真题、改题目，再拼成一套难度合适的练习。即便花这么多工夫，深浅依然很难拿捏，真题越用越少，现成的话题也很难吸引小学生的注意力。',
        '这些困扰几乎每位老师都遇到过。但我一直在想，备课全流程里**到底哪些判断非我不可**，哪些其实可以放手交给模型？这件事本可以量化，却很少有人真正去测，于是我自己写了一套工具来记录答案。',
        '学翻译时我也遇到了类似的疑问。业内讨论机器翻译时常说「人工译者更有文化敏感度」，却很少说明怎么测。影视片名正好能把这个概念落下来，只要按译者怎样处理文化图式逐一分类标注，专业译创和模型默认输出就能拿证据分清。',
      ],
    },
  },
  {
    heading: { en: 'What I bring', zh: '能力与积累' },
    body: {
      en: [
        'I am good at turning a vague construct into something that can be recorded. "Teacher effort", "cultural sensitivity" and "item quality" are widely used and rarely defined. Much of my work is deciding what would count as evidence, then building the instrument that captures it.',
        'I can build a research instrument end to end on my own: authentication, database design, LLM routing with typed repair, Word and PDF export, deployment. An instrument has to be usable before it can collect data, so I treat the engineering as part of the research. This summer I used the same skills at a listed manufacturer, deploying quantised models on its internal network.',
        'I have also written for a general readership for six years: technology essays with six-figure readerships, etymology pieces, alumni features and a short film. That work taught me to back an argument with evidence, and to explain technical ideas to readers outside the field.',
      ],
      zh: [
        '我擅长把模糊的学术概念转化为可记录的具体指标。「教师投入」「文化敏感度」「题目质量」这类词人人挂在嘴边，却很少有人界定清楚。我常做的事，就是先弄清什么才算有效证据，再动手搭工具把它记下来。',
        '我能独立完成研究工具从底层到上线的全栈开发。从身份认证、数据库设计到带自动重试的大模型路由，再到 Word 与 PDF 导出和部署上线，我都自己打通。工具必须先做到好用，才谈得上收集真实数据，因此我一直把工程实现视作研究本身的一部分。今年夏天，我也把这套技术带到一家上市制造企业，在其内网部署了量化大模型。',
        '我还面向大众读者写了六年文章，写过阅读量破十万的科技文章、英语词源随笔和校友人物特稿，也拍过一部短片。这些经历让我养成了拿证据说话的习惯，也学会了怎么把硬核的专业问题讲给外行听。',
      ],
    },
  },
  {
    heading: { en: 'What I want to do next', zh: '研究方向' },
    body: {
      en: [
        'The work I do now, and want to keep doing, is human-centred human–AI interaction. I design the interfaces and tools people use to work and learn with AI and agents, and I study the new ways of working and learning that come out of that collaboration. I care about what the model can do. I care just as much about what the person decides and learns along the way.',
        'This work needs interactive tools that hold up in practice and studies that test them properly. Building PaperCraft and the translation harnesses taught me how to turn a research question into working software; next I want to go deeper into measurement, experimental design, and the analysis of learning data at scale.',
      ],
      zh: [
        '我目前在做、以后也想继续深耕的方向，是以人为本的人机交互。我设计让人和 AI、agent 一起工作和学习的界面与工具，也观察这种协作带来的新习惯。我关心模型能做到什么，也同样关心人在里面决定了什么、学到了什么。',
        '这类研究既要工具本身经得起实际使用，也要实验设计经得起检验。做 PaperCraft 和译创约束框架的过程中，我已经习惯把研究问题落成能跑的软件。接下来，我想在测量方法、实验设计和大规模学习数据分析上扎得更深。',
      ],
    },
  },
];

export const CURRENTLY: L<string[]> = {
  en: [
    'Released Spokely (spokely.z-chen.dev, MIT), an open-source Next.js prosody score studio that marks breath groups, focus, weak forms, links and tone without altering a word of the script, with ASR-verified reference audio and an explicit counter-evidence audit.',
    'PaperCraft is complete. After a pilot with two teachers, the final report was submitted in November 2026, and I am preparing a manuscript for submission to *IEEE Transactions on Learning Technologies* (IEEE TLT).',
    'Working on my GDUFS B.A. thesis, *Grounded Transcreation of Chinese Audiovisual Titles: Corpus Evidence, Multimodal Co-text and an LLM Harness* (supervised by Prof. Chen Lang): proposal approved in November 2026 after preliminary corpus screening and LLM memorisation probes; stratified coding starts next.',
    'Coding the English–Chinese film title corpus against the three-tier cognitive-schema manual with our three-person research team.',
    'Reading on evidence-centred design, item response theory, and Best–Worst Scaling in reception research.',
  ],
  zh: [
    '开源上线英语韵律乐谱工作室 Spokely（spokely.z-chen.dev，MIT 许可）。在不改动原稿一字的前提下，为英文讲稿标注意群、调核、弱读、连读和语调线，配有经语音识别核对的示范音，并公开整理证据边界与反证文献。',
    'PaperCraft 已于 2026 年 11 月结题，完成两位一线教师的试点并提交结题报告。目前正整理论文手稿，拟投稿 *IEEE Transactions on Learning Technologies*（IEEE TLT）。',
    '正在推进广外翻译学本科毕业论文《有据可依的影视剧片名译创：基于官方译名语料与多模态伴随文本的大模型约束框架研究》（陈朗教授指导）。已完成语料初筛和大模型记忆探测，开题报告于 2026 年 11 月通过，接下来开始分层编码。',
    '和三人课题组一起，对照三层认知图式手册给中英电影片名语料编码。',
    '研读以证据为中心的设计（ECD）、项目反应理论（IRT）与受众接受研究中的最佳与最差量表（Best–Worst Scaling）文献。',
  ],
};
