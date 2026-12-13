// One level of a breadcrumb trail. The last level has no href.
export interface BreadcrumbLevel {
  readonly text: string;
  readonly href?: string;
}
