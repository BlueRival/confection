import { describe, expect, it } from 'vitest';
import { hideNames } from './hide-names.ts';

const code = (name: string): string => /_[0-9a-f]{8}/.exec(hideNames(`this._${name}`))?.[0] ?? '';

const read = (line: string): string => hideNames(`  private measure = 1;\n  private load = 2;\n${line}`).split('\n')[2] ?? '';

describe('hideNames', () => {
  it('gives a private member a code where it is declared and where it is read, and the same code every time', () => {
    const text = hideNames(
      '  private readonly measure = (): void => {};\n  private async load(): Promise<void> {}\n  run(): void { this.measure(); void this.load(); }\n',
    );
    const [measure, load] = [...text.matchAll(/(_[0-9a-f]{8})/g)].map((found) => found[1]);
    expect(text).toBe(
      `  private readonly ${measure} = (): void => {};\n  private async ${load}(): Promise<void> {}\n  run(): void { this.${measure}(); void this.${load}(); }\n`,
    );
    expect(measure).not.toBe(load);
    expect(hideNames('  private readonly measure = 1;\n')).toContain(String(measure));
  });

  it('gives a private member its code where it is taken out of this by its name, and keeps the name of the variable', () => {
    const [, measure, load] = /private (\w+) = 1;\n {2}private (\w+)/.exec(hideNames('  private measure = 1;\n  private load = 2;\n')) ?? [];
    expect(read('const { measure, value, load: first } = this;')).toBe(`const { ${measure}: measure, value, ${load}: first } = this;`);
    expect(read('const { measure } = box;')).toBe('const { measure } = box;');
  });

  it('leaves the same word alone where it is not that member', () => {
    const rest = 'box.measure(measure); <p part="measure">{this.measureAll}</p>; // measure\n';
    expect(hideNames(`  private measure = 1;\n${rest}`).endsWith(rest)).toBe(true);
  });

  it('leaves a name that the file does not declare private, and a private member of the class itself', () => {
    const text = '  @Prop() value = 1;\n  private static parse(): void {}\n  run(): void { this.value = 2; Base.parse(); }\n';
    expect(hideNames(text)).toBe(text);
  });

  it('leaves a private constructor, and gives a member whose name only starts like it a code', () => {
    const text = '  private constructor(size: number) {}\n';
    expect(hideNames(text)).toBe(text);
    expect(hideNames('  private constructorOf = 1;\n')).toMatch(/^ {2}private _[0-9a-f]{8} = 1;/);
  });

  it('gives a name that starts with an underscore its code everywhere, also where it is watched by its name', () => {
    expect(hideNames("@State() _active = 0;\n@Watch('_active') changed(): void { this._active = 1; }")).toBe(
      `@State() ${code('active')} = 0;\n@Watch('${code('active')}') changed(): void { this.${code('active')} = 1; }`,
    );
    expect(hideNames('  private _open = 1;\n  run(): void { this._open = 2; }')).toBe(
      `  private ${code('open')} = 1;\n  run(): void { this.${code('open')} = 2; }`,
    );
    expect(hideNames('class="cf-tab__label"; --cf-_gap; __filename')).toBe('class="cf-tab__label"; --cf-_gap; __filename');
  });
});
