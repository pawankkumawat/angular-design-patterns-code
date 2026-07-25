import { InjectionToken } from '@angular/core';

export interface IFooterSample {
  save(): void;
  discard(): void;
  refresh(): void;
  // next: () => void;
}

export interface INext{
  next: () => void;
}

export const FOOTER_SAMPLE_TOKEN = new InjectionToken<IFooterSample>('FOOTER_SAMPLE_TOKEN');
export const NEXT_TOKEN = new InjectionToken<INext>('NEXT_TOKEN');
