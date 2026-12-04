import type { L } from '@/content/types';

/** Interface words this body adds. Every sentence of content stays in content/projects/papercraft.ts. */
export const STR = {
  tryIt: { en: 'Try it yourself', zh: '先自己选一次' } as L,
  key: { en: 'The key', zh: '标准答案' } as L,
  also: { en: 'also fits', zh: '也对' } as L,
  stepOf: { en: 'Step', zh: '第' } as L,
  stepOfTail: { en: 'of 6', zh: '步 / 共 6 步' } as L,
  rulesOff: { en: 'Rules off', zh: '规则关' } as L,
  rulesOn: { en: 'Rules on', zh: '规则开' } as L,
  of40: { en: 'of 40 paired topics', zh: '共 40 组配对话题' } as L,
  following: { en: 'drafts following the word-class rule', zh: '份初稿遵循词类规则' } as L,
  lengthLabel: { en: 'Items a candidate could answer by length', zh: '考生可以凭长度猜出的题' } as L,
  of84: { en: 'of 84', zh: '共 84 道' } as L,
  prompt: { en: 'Written in the prompt', zh: '写进 prompt' } as L,
  code: { en: 'Blocked in code', zh: '程序阻断' } as L,
  ringCaption: { en: 'first-pass drafts, 14 text-based item types, as of 16 Oct', zh: '首次通过规格检查的初稿，14 种文本题型，截至 10 月 16 日' } as L,
  teacherA: { en: 'Teacher A', zh: '教师 A' } as L,
  teacherB: { en: 'Teacher B', zh: '教师 B' } as L,
  enlarge: { en: 'Enlarge', zh: '放大' } as L,
  close: { en: 'Close', zh: '关闭' } as L,
  wall: { en: 'The workspace, as built', zh: '工作台实物' } as L,
} as const;
