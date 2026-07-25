/**
 * Contract every create-order section must fulfill.
 * Parent / coordinator only depend on this interface — never on concrete components.
 */
export interface Section {
  readonly sectionName: string;
  getValue(): unknown;
}
