import { InjectionToken } from '@angular/core';
import { Section } from './section';

/**
 * Token each section component exposes via `providers`.
 * Parent discovers all of them with `viewChildren(SECTION)` — not via `@Inject(SECTION)`.
 * (Child providers are never visible to the parent injector.)
 */
export const SECTION = new InjectionToken<Section>('SECTION');
