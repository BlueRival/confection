// Draws the choice of a month and a year: two lists side by side, each with one Tab stop.
import { h } from '@stencil/core';
import type { FunctionalComponent } from '@stencil/core';
import type { Limits } from './calendar.choice';
import { isOutside, monthsOf } from './calendar.choice';
import { dateText } from '../../../shared/language/formats';
import { startOfMonth, toISO } from '../../../shared/dates';
import type { Audience } from '../../../shared/language/reader';

interface ChoiceProps {
  readonly reader: Audience;
  /** The first day of the month on view. */
  readonly shown: string;
  readonly today: string;
  readonly years: readonly number[];
  readonly limits: Limits;
  readonly names: { readonly months: string; readonly years: string };
}

interface OptionProps {
  readonly kind: 'month' | 'year';
  readonly date: string;
  readonly text: string;
  readonly name: string;
  readonly isShown: boolean;
  readonly isNow: boolean;
  readonly isOff?: boolean;
}

const Option: FunctionalComponent<OptionProps> = ({ kind, date, text, name, isShown, isNow, isOff = false }) => (
  <div
    part={`${kind}-option`}
    role="option"
    class={{ 'cf-calendar__option': true, 'cf-calendar__option--now': isNow }}
    data-kind={kind}
    data-choose={date}
    tabindex={isShown ? '0' : '-1'}
    aria-label={name}
    aria-selected={isShown ? 'true' : 'false'}
    aria-current={isNow ? 'date' : undefined}
    aria-disabled={isOff ? 'true' : undefined}
  >
    {text}
  </div>
);

export const Choice: FunctionalComponent<ChoiceProps> = ({ reader, shown, today, years, limits, names }) => {
  const [year, month] = [Number(shown.slice(0, 4)), shown.slice(5, 7)];
  return [
    <div role="listbox" class="cf-calendar__month-options" aria-label={names.months}>
      {monthsOf(year).map((date) => (
        <Option
          kind="month"
          date={date}
          text={dateText(reader, date, 'monthShort')}
          name={dateText(reader, date, 'month')}
          isShown={date === shown}
          isNow={date === startOfMonth(today)}
          isOff={isOutside(date, limits)}
        />
      ))}
    </div>,
    <div role="listbox" class="cf-calendar__year-options" aria-label={names.years}>
      {years.map((one) => {
        const date = `${toISO(one, 1, 1).slice(0, 5)}${month}-01`;
        const text = dateText(reader, date, 'year');
        return <Option kind="year" date={date} text={text} name={text} isShown={one === year} isNow={one === Number(today.slice(0, 4))} />;
      })}
    </div>,
  ];
};
