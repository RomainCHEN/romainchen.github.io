import type { L } from '@/content/types';

/**
 * Interface words the replica adds. Every sentence of a case study stays in
 * `content/projects/`; these are the short labels the layout itself needs.
 */
export const EC = {
  links: { en: 'Project links', zh: '项目链接' } as L,

  /** PaperCraft's chapter names, one word each. */
  chapters: {
    problem: { en: 'Problem', zh: '问题' },
    checks: { en: 'Checks', zh: '校验' },
    loop: { en: 'Loop', zh: '闭环' },
    system: { en: 'System', zh: '系统' },
    guards: { en: 'Guards', zh: '防护' },
    results: { en: 'Results', zh: '结果' },
    rules: { en: 'Rules', zh: '规则' },
    pilot: { en: 'Pilot', zh: '试点' },
    evidence: { en: 'Evidence', zh: '证据' },
    refs: { en: 'References', zh: '参考文献' },
  } satisfies Record<string, L>,

  /** The board that compares one rule written in the prompt with the same rule as a code check. */
  promptBar: { en: 'Rule in the prompt', zh: '规则写进 prompt' } as L,
  codeBar: { en: 'Rule in a code check', zh: '规则改由程序校验' } as L,

  /** The references list's show/hide control. */
  refsMore: { en: 'Show all references', zh: '展开全部参考文献' } as L,
  refsLess: { en: 'Show fewer references', zh: '收起参考文献' } as L,

  /** A pilot session card. */
  session: { en: 'Session', zh: '第' } as L,
  sessionTail: { en: '', zh: ' 轮' } as L,
} as const;
