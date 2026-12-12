import { describe, expect, it } from 'vitest';
import { hideNames } from './hide-names.ts';

const code = (name: string): string => /_[0-9a-f]{8}/.exec(hideNames(`this._${name}`))?.[0] ?? '';

describe('hideNames', () => {
  it('gives a private member a code where it is declared and where it is read, and the same code every time', () => {
    const text = hideNames('  private readonly measure = (): void => {};\n  private async load(): Promise<void> {}\n  run(): void { this.measure(); void this.load(); }\n');
    const [measure, load] = [...text.matchAll(/(_[0-9a-f]{8})/g)].map((found) => found[1]);
    expect(text).toBe(`  private readonly ${measure} = (): void => {};\n  private async ${load}(): Promise<void> {}\n  run(): void { this.${measure}(); void this.${load}(); }\n`);
    expect(measure).not.toBe(load);
    expect(hideNames('  private readonly measure = 1;\n')).toContain(String(measure));
  });

  it('leaves the same word alone where it is not that member', () => {
    const rest = 'box.measure(measure); <p part="measure">{this.measureAll}</p>; // measure\n';
    expect(hideNames(`  private measure = 1;\n${rest}`).endsWith(rest)).toBe(true);
  });

  it('leaves a name that the file does not declare private, and a private member of the class itself', () => {
    const text = '  @Prop() value = 1;\n  private static parse(): void {}\n  run(): void { this.value = 2; Base.parse(); }\n';
    expect(hideNames(text)).toBe(text);
  });

  it('gives a name that starts with an underscore its code everywhere, also where it is watched by its name', () => {
    expect(hideNames("@State() _active = 0;\n@Watch('_active') changed(): void { this._active = 1; }")).toBe(`@State() ${code('active')} = 0;\n@Watch('${code('active')}') changed(): void { this.${code('active')} = 1; }`);
    expect(hideNames('  private _open = 1;\n  run(): void { this._open = 2; }')).toBe(`  private ${code('open')} = 1;\n  run(): void { this.${code('open')} = 2; }`);
    expect(hideNames('class="bx-tab__label"; --bx-_gap; __filename')).toBe('class="bx-tab__label"; --bx-_gap; __filename');
  });
});
