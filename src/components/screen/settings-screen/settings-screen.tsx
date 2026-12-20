// Implements layouts/settings-screen/spec.md, spec version 0.2.0. Renders the css-elements settings screen inside its shadow root.
import { Component, Element, Event, Method, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { ChildItems } from '../../../shared/slots';
import { focusSectionHeading, linkOf, sectionName } from './settings-screen.helpers';
import { textOf } from '../../../shared/language/language';

/**
 * A settings screen groups the settings of one subject into sections, with a navigation of the sections beside them.
 * The sections are `cf-settings-section` tags between the tags. The navigation is made from them: each section adds one
 * link, with its `heading` as the label and its `icon`. Choosing a link scrolls to the section and moves focus to its
 * heading. `group` names the section that is current.
 *
 * @slot - The sections, as `cf-settings-section` tags.
 * @fires cf-group-change - The reader chose a section in the navigation. The detail holds `group`.
 * @part base - The screen.
 * @part nav - The region of the navigation.
 * @part sections - The column of sections.
 */
@Component({
  tag: 'cf-settings-screen',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'settings-screen.css', 'settings-screen.host.css'],
  shadow: true,
})
export class CfSettingsScreen {
  @Element() host!: HTMLElement;

  /** The reader chose a section in the navigation. The detail holds `group`. */
  @Event({ eventName: 'cf-group-change', bubbles: true, composed: true, cancelable: false }) cfGroupChange!: EventEmitter<{ group: string }>;

  /** The name of the section that is shown. */
  @Prop({ reflect: true, mutable: true }) group = '';
  /** The accessible name of the navigation of sections. Without it, the text `settingsGroups` of the language of the page: "Settings groups" in English. */
  @Prop() navLabel?: string;

  private readonly items = new ChildItems(() => this.host, 'cf-settings-section', 'section');

  private readonly handleNav = (event: Event): void => {
    const link = event.composedPath().find((node): node is HTMLAnchorElement => node instanceof HTMLAnchorElement);
    if (!link) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    this.showSection((link.getAttribute('href') ?? '').slice(1));
  };

  connectedCallback(): void {
    this.items.connect();
  }

  disconnectedCallback(): void {
    this.items.disconnect();
  }

  /** Makes the section named `name` current, scrolls to it, and moves focus to its heading. */
  @Method()
  async goTo(name: string): Promise<void> {
    this.showSection(name);
  }

  private showSection(name: string): void {
    this.group = name;
    this.cfGroupChange.emit({ group: name });
    const section = this.items.elements.find((item) => sectionName(item) === name);
    section?.scrollIntoView({ block: 'start' });
    if (section) {
      focusSectionHeading(section);
    }
  }

  render(): VNode {
    const sections = this.items.elements;
    return (
      <div part="base" class="cf-settings-screen">
        <div part="nav" class="cf-settings-screen__nav" onClick={this.handleNav}>
          <cf-side-navigation
            label={this.navLabel ?? textOf(this.host, 'settingsGroups')}
            toggle-label={this.navLabel ?? textOf(this.host, 'settingsGroups')}
            items={sections.map((section) => linkOf(section, this.group))}
          ></cf-side-navigation>
        </div>
        <div part="sections" class="cf-settings-screen__sections">
          {sections.map((_, index) => (
            <slot name={this.items.slotName(index)}></slot>
          ))}
        </div>
      </div>
    );
  }
}
