import { validateRegistry, type MiniappRegistration } from '../lib/miniapp-registry';
import { metadata as app0 } from './plan-b/metadata';

if (app0.slug !== 'plan-b' || app0.status !== 'published') throw new Error('Invalid published miniapp descriptor.');
export const miniappRegistry = validateRegistry([
  { descriptor: app0, loadEntry: () => import('./plan-b/entry.astro') },
] satisfies readonly MiniappRegistration[]);
