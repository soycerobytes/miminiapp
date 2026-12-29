export interface LegalSection {
  title: string;
  body: readonly string[];
}

export interface LegalPage {
  title: string;
  description: string;
  /** Last update shown under the heading; omitted where it does not apply. */
  updated?: string;
  sections: Readonly<Record<string, LegalSection>>;
}

export type StorageArea = 'local' | 'session';

export interface StorageEntry {
  area: StorageArea;
  purpose: string;
  duration: string;
}

export interface PrivacyPage extends LegalPage {
  storage: {
    caption: string;
    headers: { key: string; area: string; purpose: string; duration: string };
    areas: Readonly<Record<StorageArea, string>>;
    entries: Readonly<Record<string, StorageEntry>>;
  };
  history: {
    caption: string;
    headers: { date: string; change: string };
    entries: Readonly<Record<string, { date: string; change: string }>>;
  };
}

export interface LegalCopy {
  updatedLabel: string;
  contents: string;
  pending: string;
  privacy: PrivacyPage;
  legal: LegalPage;
  credits: LegalPage;
}
