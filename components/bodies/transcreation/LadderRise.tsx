import type { Locale } from '@/content/types';
import { STRINGS } from './strings';

export interface Step {
  operation: string;
  load: 1 | 2 | 3 | 4;
  source: string;
  human: string;
  machine: string;
}

/**
 * The four schema operations as a staircase of cognitive load. Each step
 * rises as it enters the viewport, the tallest last, and sets the human
 * rendering beside the literal one.
 */
export function LadderRise({ steps, locale }: { steps: Step[]; locale: Locale }) {
  return (
    <div className="tb-ladder">
      <div className="tb-ladder-sticky">
        <div className="tb-plate tb-steps">
          {steps.map((step) => (
            <div key={step.operation} className="tb-step" style={{ '--load': step.load } as React.CSSProperties}>
              <p className="tb-step-op">
                {step.operation} <span className="tb-step-load">{STRINGS.load[locale]} {step.load}</span>
              </p>
              <p className="tb-step-source" lang={han(step.source) ? 'zh-Hans' : 'en'}>
                {step.source}
              </p>
              <p className="tb-step-titles">
                <span>
                  <span>{STRINGS.humanTitle[locale]}</span>
                  <b lang={han(step.human) ? 'zh-Hans' : 'en'}>{step.human}</b>
                </span>
                <span>
                  <span>{STRINGS.literalTitle[locale]}</span>
                  <b lang={han(step.machine) ? 'zh-Hans' : 'en'}>{step.machine}</b>
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function han(text: string): boolean {
  return /[一-鿿]/.test(text);
}
