import { Component, Element, Prop, h } from '@stencil/core';
import type { Size } from '../../../shared/setting-types';
import type { GroupPerson } from './avatar-group.types';
import { textOf } from '../../../shared/language/language';

/**
 * An avatar group shows several people in one short row of overlapping circles, such as the members of a team. When
 * there are more people than `max`, the last circle holds the number of people who are not shown.
 *
 * @part base - The list.
 * @part person - The place of one person.
 * @part more - The circle with the number of people who are not shown.
 */
@Component({
  tag: 'cf-avatar-group',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'avatar-group.css', 'avatar-group.host.css'],
  shadow: true,
})
export class CfAvatarGroup {
  @Element() host!: HTMLElement;

  /** The people, the most important first. */
  @Prop() people: GroupPerson[] = [];
  /** The largest number of people to show. */
  @Prop() max = 4;
  /** The size of the circles: sm, md, or lg. */
  @Prop({ reflect: true }) size: Size = 'md';
  /** The accessible name of the group, such as "Members of the project". */
  @Prop() label = '';

  private renderMore(count: number) {
    return (
      <li part="more" class="cf-avatar-group__more">
        <span aria-hidden="true">{`+${count}`}</span>
        <span class="cf-visually-hidden-text">{textOf(this.host, 'andMore', { count })}</span>
      </li>
    );
  }

  render() {
    const people = this.people ?? [];
    const shown = people.slice(0, Math.max(1, this.max));
    const rest = people.length - shown.length;
    const classes = { 'cf-avatar-group': true, [`cf-avatar-group--${this.size}`]: this.size === 'sm' || this.size === 'lg' };
    return (
      <ul part="base" class={classes} role="list" aria-label={this.label || undefined}>
        {shown.map(({ name, src = '', color = '' }) => (
          <li part="person" class="cf-avatar-group__person">
            <cf-avatar name={name} src={src} color={color} size={this.size}></cf-avatar>
          </li>
        ))}
        {rest > 0 ? this.renderMore(rest) : null}
      </ul>
    );
  }
}
