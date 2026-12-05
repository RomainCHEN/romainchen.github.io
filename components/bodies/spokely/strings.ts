import type { Locale } from '@/content/types';

/**
 * Interface words the Spokely body adds. Every sentence of prose on the page
 * comes from content/projects/spokely.ts; only control labels, status lines
 * and the tags on the demonstrations live here, in both languages.
 */
export const STRINGS = {
  /** The lede, as its layers are drawn. */
  ledeLayers: { en: 'Layers drawn on this paragraph', zh: '这段话标出的图层' },

  /** The paper / spoken comparison. */
  paper: { en: 'On paper', zh: '纸上' },
  spoken: { en: 'Spoken', zh: '连贯读法' },
  compareLabel: { en: 'Divider between the written sentence and its score', zh: '原句与韵律谱之间的分隔线' },
  compareHint: { en: 'Drag the divider', zh: '拖动分隔线' },

  /** The index-only pipeline demonstration. */
  pipeLabel: { en: 'The five stages of an index-only pass', zh: '只返回词下标的五个阶段' },
  pipeTokens: { en: 'Frozen tokens', zh: '锁定的词元' },
  pipeModel: { en: 'The model returns', zh: '模型返回' },
  pipeCheck: { en: 'Fresh tokenisation of the script', zh: '原稿重新分词' },
  pipePass: { en: 'Every token matches the script', zh: '每个词元都与原稿一致' },
  pipeTamper: { en: 'Let the model change a word', zh: '试着让模型改一个词' },
  pipeUndo: { en: 'Undo the change', zh: '撤销改动' },
  /** The studio's own error (src/components/studio/studio-client.tsx). */
  pipeReject: {
    en: 'The score did not reconstruct the script exactly. Please score again.',
    zh: '标注结果没能逐字还原原稿，请重新标注。',
  },

  /** Titles beside the figures that a band shows on their own. */
  studio: { en: 'The studio', zh: '工作台' },

  /** The rehearsal stage. */
  rehearsal: { en: 'Rehearsal', zh: '排练' },
  rehearsalLabel: { en: 'The demo script on the rehearsal stage, the current line following the voice', zh: '排练视图中的示例讲稿，当前行随示范音推进' },

  /** The counter-finding cards. */
  finding: { en: 'Finding', zh: '反证结论' },
  change: { en: 'Change in Spokely', zh: 'Spokely 的改动' },
  turn: { en: 'Turn over', zh: '翻面' },

  /** The evidence staff. */
  staffLabel: { en: 'Evidence, one bar per item', zh: '实证进度，每项一小节' },

  /** The latency meter's axis. */
  seconds: { en: 's', zh: '秒' },
} satisfies Record<string, Record<Locale, string>>;
