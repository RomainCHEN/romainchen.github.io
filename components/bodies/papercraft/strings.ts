import type { L } from '@/content/types';

/**
 * Interface words this body adds. Every sentence of content stays in
 * content/projects/papercraft.ts; the item and the loop window carry the
 * product's own copy in English, as the artefact does.
 */
export const STR = {
  instruction: {
    en: 'Read the notice and pick the one true statement.',
    zh: '读这张告示，选出唯一正确的说法。',
  } as L,
  key: { en: 'Key', zh: '标准答案' } as L,
  alsoTrue: { en: 'Also true', zh: '也成立' } as L,
  verdict: {
    en: 'A fluent draft can still be a wrong item.',
    zh: '写得通顺，也可能是一道错题。',
  } as L,
  rulesOff: { en: 'Rules off', zh: '规则关' } as L,
  rulesOn: { en: 'Rules on', zh: '规则开' } as L,
  of40: { en: 'of 40 paired topics', zh: '/ 40 组配对话题' } as L,
  lengthLabel: { en: 'Items a candidate could answer by length', zh: '考生可以凭长度猜出的题' } as L,
  promptBar: { en: 'Rule in the prompt', zh: '规则写进 prompt' } as L,
  codeBar: { en: 'Rule in a code check', zh: '规则改由程序拦' } as L,
  of84: { en: 'of 84 items', zh: '/ 84 道题' } as L,
  step: { en: 'Step', zh: '第' } as L,
  stepTail: { en: 'of 6', zh: '步，共 6 步' } as L,
  session: { en: 'Session', zh: '第' } as L,
  sessionTail: { en: '', zh: '轮' } as L,
  teacher: { en: 'Teacher', zh: '教师' } as L,
  enlarge: { en: 'Full size', zh: '查看原图' } as L,
  wall: { en: 'The workspace, as built', zh: '建成的样子' } as L,
  wallHint: { en: 'Scroll sideways for all three.', zh: '横向滑动可看全部三张。' } as L,
  generateAlt: {
    en: 'The Generate page: exam, exercise type, topic, difficulty and grammar focus on the left, and on the right the drafted A2 Key Part 4 cloze, with its badges, complete reference passage, gapped passage and the first questions.',
    zh: '生成页：左侧是考试、题型、话题、难度和语法点，右侧是一份 A2 Key 第 4 部分完形初稿，含标签、参考全文、挖空后的原文和头两道题。',
  } as L,
  generateCaption: {
    en: 'Generate page, final build.',
    zh: '生成页，最终版。',
  } as L,
} as const;
