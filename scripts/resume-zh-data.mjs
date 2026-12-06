/**
 * 中文求职简历的内容源。
 *
 * 与网站上的英文学术 CV（content/cv.ts）刻意分开，两份文件的读者不同：
 *
 *   英文 CV   → 研究生招生委员会。看研究潜力、方法训练、相关课程。
 *   中文简历  → 企业 HR 与技术面试官。看能上手什么、做过什么、量化结果。
 *
 * 所以这里保留广交会、少数派、公众号这些学术 CV 上删掉的内容，把大模型部署、
 * RAG、ERP 这类关键词放在显眼位置，并且不写评估方案、构念效度之类的学术表述。
 *
 * 内容以 2026-08 版 resume_zh.pdf 为准，另外更正了两处：
 *   CIUTI 是国际大学翻译学院联合会，不是国际译联（后者是 FIT）。
 *   新东方的正式名称是新东方教育科技集团，不是科技教育集团。
 */

/**
 * Version stamp. The download link appends it to invalidate caches, so it has to
 * change whenever the PDF does. A date alone cannot: a single day can hold
 * several rebuilds, and the second one would keep the first one's URL and be
 * served from cache. The footer prints only the date part.
 */
export const UPDATED = '2026-12-06T15:45';

export const HEADER = {
  name: '陈泽铭',
  latin: 'Zeming (Romain) Chen',
  // 求职意向放在最显眼处，HR 六秒扫描先看这一行。
  target: 'AI / 互联网 / 翻译 · 2027 届本科毕业生',
  /**
   * 手机号不写入公开仓库。
   *
   * 网站上的 public/resume-zh.pdf 谁都能下载，默认构建绝不输出电话。
   * 需要生成投递用私密版（resume-zh-private.pdf，已在 .gitignore 中忽略）时，
   * 运行 `RESUME_PHONE=1 RESUME_PHONE_NUMBER="..." npm run resume`，
   * 或在本地创建已忽略的 `scripts/resume-zh-phone.local.json`。
   */
  contacts: [
    { label: '邮箱', value: 'contact@z-chen.dev' },
    { label: '个人主页', value: 'romain.is-a.dev' },
    { label: 'GitHub', value: 'github.com/RomainCHEN' },
    { label: '意向城市', value: '广州 / 深圳 / 佛山' },
  ],
};

export const SECTIONS = [
  {
    heading: '教育背景',
    entries: [
      {
        title: '广东外语外贸大学 · 澳门理工大学',
        meta: '翻译学 + 计算机科学 双学位（本科）',
        when: '2023.09 – 2027.06',
        where: '广州 / 澳门',
        points: [
          '**翻译方向**：英汉对比翻译、基础笔译、交替传译、同声传译、计算机辅助翻译、应用翻译、语言学导论。',
          '**计算机方向**：数据结构与算法、数据库设计、离散数学、人工智能、数据科学与商业分析、项目管理、Python / Java 程序设计。',
          '**在读**：自然语言处理、机器翻译、翻译数据挖掘；本科毕业论文已开题（《有据可依的影视剧片名译创》）。',
        ],
      },
    ],
  },
  {
    heading: '实习经历',
    entries: [
      {
        title: '广东道氏技术股份有限公司（深交所 300409）',
        meta: 'IT 部 实习生',
        when: '2026.06 – 2026.08',
        where: '佛山',
        points: [
          '**本地化大模型部署**：用 Ollama 与量化技术完成开源大模型的内网部署与测试，跨配置测试推理吞吐，为模型选型提供依据。',
          '**企业知识库（RAG）与运维**：参与搭建基于本地大模型的企业知识库（负责文档预处理与接入），协助 ERP / WMS 运维测试。',
        ],
      },
      {
        title: '中国对外贸易中心集团有限公司（广交会）',
        meta: '对外联络部 境外采购商 Vlog 工作组',
        when: '2025.04 – 2025.05',
        where: '广州',
        points: [
          '**多媒体项目管理**：带 3 人小组建立策划至执行标准化产出流程，采访数百位境外采购商并交付 20 余条宣传视频（单条播放破 10 万），协助筹办颁奖典礼与 2 项传统文化活动。',
        ],
      },
      {
        title: '广州贝拉教育科技有限公司',
        meta: '小学英语教师（兼职）',
        when: '2024.05 – 2025.09',
        where: '广州',
        points: [
          '独立承担剑桥 KET 与《新概念英语》主讲，自编教案、课件与每周练习，以阶段测试追踪考点掌握度并沉淀可复用题库。',
        ],
      },
      {
        title: '新东方教育科技集团',
        meta: '中学部 英语助教',
        when: '2024.01 – 2024.02',
        where: '佛山',
        points: [
          '配合主讲教师开展 K12 中学英语教学与课件制作，建立互动与考点追踪表分层辅导，并定期向家长反馈错题归因。',
        ],
      },
    ],
  },
  {
    heading: '项目经历',
    entries: [
      {
        title: 'PaperCraft：剑桥 KET / PET 智能出题系统',
        meta: '毕业设计 · 独立开发（全栈）',
        when: '2026.05 – 2026.11',
        where: '',
        points: [
          '**Human-in-the-loop 与定制 Harness**：固定调用顺序、确定性校验与失败重试覆盖 15 种剑桥题型；教师批改留痕并经离线闭环归纳规则，由另一厂商模型审计、教师采纳后生效。',
          '**落地与试点**：已上线用于真实课堂，2 位一线教师完成试点并提交结题报告，正准备投稿 IEEE TLT。',
        ],
      },
      {
        title: 'Spokely：开源英语韵律乐谱工作室（spokely.z-chen.dev · MIT）',
        meta: '独立全栈开发 · Next.js 16 / TypeScript / DeepSeek / MiMo TTS & ASR',
        when: '2026.11 – 2026.12',
        where: '',
        points: [
          '**下标约束流式标注**：模型仅输出词下标，配确定性修复与客户端逐词还原校验（6 / 6 核验通过），NDJSON 流式标注意群、调核、弱读、连读与语调，支持提词器排练与导出。',
          '**ASR 核对示范音与测试**：按意群合成 MiMo 音频、客户端精准插停顿与 0.85–1.5× 调速，ASR 逐词比对拦截错词；含 136 个单元测试与 29 个 Playwright 端到端测试。',
        ],
      },
      {
        title: 'IELTS Coach：个性化雅思口语与写作备考 agent skill（开源）',
        meta: '独立完成教学设计与开发',
        when: '2026.07 – 2026.09',
        where: '',
        points: [
          '**核心设计**：跨考季持久化 Agent Skill，支持自适应计划调度，先访谈采集素材再生成范文，含 MCP 视觉代理与复盘站点。',
        ],
      },
    ],
  },
  {
    heading: '组织与作品',
    entries: [
      {
        title: '少数派（sspai.com）Matrix 签约作者 · 公众号「一本正经说英语」主理人',
        meta: '',
        when: '2017.08 – 至今',
        where: '',
        points: [
          '在少数派发布 4 篇原创文章（累计阅读 18.1 万+），公众号撰写英语词源与历史语言学专栏。',
        ],
      },
      {
        title: '广外学生校友工作联合会 新闻传播部 部长',
        meta: '',
        when: '2023.10 – 2025.12',
        where: '',
        points: [
          '撰写并发布多篇高阅读量推文，采访美国南加州华人联合总会会长等人士，负责校友返校接待。',
        ],
      },
    ],
  },
];

export const SKILLS = [
  {
    label: '技能',
    value:
      'Python · Java · TypeScript · React / Next.js · PostgreSQL / Supabase · 大模型部署与量化 (Ollama) · RAG 与 Agent 工作流 · SQL · R · Git / Linux · Final Cut Pro · CAT 工具 (Trados、Déjà Vu)',
  },
  {
    label: '语言',
    value: '粤语 (母语) · 普通话 (二级甲等) · 英语 (IELTS 7.5) · 日语 (JLPT N4)',
  },
  {
    label: '证书',
    value:
      '全国计算机等级考试三级 (Linux 应用与开发技术) · Google Analytics 初级认证 · 英语专业四级',
  },
  {
    label: '获奖',
    value:
      'CIUTI 短视频大赛一等奖 · 世界媒体峰会优秀志愿者 · 中传「小白杨」数字艺术大赛三等奖',
  },
];
