import { PaperCraftLoopDevice, LOOP_VIEWS, type LoopView } from '@/components/worlds/PaperCraftLoopDevice';
import type { Locale } from '@/content/types';
import '@/components/worlds/papercraft.css';
import '@/components/worlds/papercraft-walk.css';

/**
 * The figure a step shows while it is the current one. A project's adapter
 * names the view; this is where a view becomes a picture, so the steps
 * themselves stay plain data.
 */
export function StepFigure({ view, locale = 'en' }: { view?: string; locale?: Locale }) {
  if (!view) return null;
  if (!(LOOP_VIEWS as readonly string[]).includes(view)) {
    throw new Error(`The steps name a figure "${view}" that no device draws`);
  }
  return <PaperCraftLoopDevice view={view as LoopView} locale={locale} />;
}
