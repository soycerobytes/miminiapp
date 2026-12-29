import type { MiniappCategory } from '../../lib/miniapp-registry';

export interface CommonCopy {
  meta: { title: string; description: string };
  navigation: {
    skip: string;
    label: string;
    catalogue: string;
    project: string;
    language: string;
    spanish: string;
    english: string;
  };
  hero: {
    badge: string;
    titleLines: readonly string[];
    titleAccent: string;
    emptyLead: string;
    populatedLead: string;
    cta: string;
  };
  catalogue: {
    title: string;
    quietLines: readonly string[];
    open: string;
    /** Badge on the newest app while it is new. */
    new: string;
    /** Short names of the kinds of tool, shown on each catalogue row. */
    categories: Readonly<Record<MiniappCategory, string>>;
    emptyTitleLines: readonly string[];
    emptyDescription: string;
    emptyNoteLines: readonly string[];
  };
  footer: {
    description: string;
    /** Name of the footer navigation to the institutional pages. */
    legal: string;
    links: { privacy: string; legal: string; credits: string };
  };
  appearance: { label: string; light: string; dark: string; system: string };
  motion: {
    pause: string;
    resume: string;
    running: string;
    paused: string;
  };
  errors: {
    title: string;
    description: string;
    heading: string;
    message: string;
    home: string;
  };
}
