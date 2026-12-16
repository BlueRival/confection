import type { TextKey } from '../../../shared/language/english';
import type { IconName } from '../../../shared/icon/icon-paths';

// The overall status of the page, from the most severe state of any service.
export interface OverallStatus {
  readonly tone: string;
  readonly icon: IconName;
  readonly title: TextKey;
}

// The heading tags of a status page: the title, the sections, and the notices.
export interface StatusHeadings {
  readonly title: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  readonly section: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  readonly notice: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

// One section of notices: the part and the id of the section, its title, the sentence for no entry, and the kind it holds.
export interface NoticeSection {
  readonly part: string;
  readonly id: string;
  readonly title: TextKey;
  readonly none: TextKey;
  readonly kind: string;
}
