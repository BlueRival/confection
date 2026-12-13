// The entries of the primary navigation.

/** A link to one section, or to one page in the panel of a group. */
export interface PrimaryNavigationLink {
  readonly href: string;
  readonly label: string;
  readonly current?: boolean;
}

/** A group: a button that opens a panel with the links of the group. */
export interface PrimaryNavigationGroup {
  readonly label: string;
  readonly children: readonly PrimaryNavigationLink[];
}

export type PrimaryNavigationItem = PrimaryNavigationLink | PrimaryNavigationGroup;
