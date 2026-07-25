import { Injectable } from '@angular/core';
import { Section } from '../section';

/**
 * Composite manager: builds the save payload from any Section[].
 * Does not discover children — parent passes sections from viewChildren(SECTION).
 */
@Injectable()
export class CreateOrderCoordinator {
  save(sections: readonly Section[]): Record<string, unknown> {
    return sections.reduce<Record<string, unknown>>((acc, section) => {
      acc[section.sectionName] = section.getValue();
      return acc;
    }, {});
  }
}
