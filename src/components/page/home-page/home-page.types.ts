import type { IconName } from '../../../shared/icon/icon-paths';

/** One task card of the home page. The whole card is one link. */
export interface HomeTask {
  heading: string;
  text: string;
  href: string;
  icon: IconName;
}

/** One news item of the home page. */
export interface HomeNewsItem {
  heading: string;
  text?: string;
  date?: string;
  href: string;
}
