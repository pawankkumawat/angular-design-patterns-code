import { InjectionToken } from '@angular/core';
import type { PaymentProcessor } from '../adapter/payment-interfaces';

export type PaymentMethod = 'paypal' | 'stripe' | 'razorpay';

export const PAYPAL_PROCESSOR = new InjectionToken<PaymentProcessor>(
  'PAYPAL_PROCESSOR',
);

export const STRIPE_PROCESSOR = new InjectionToken<PaymentProcessor>(
  'STRIPE_PROCESSOR',
);

export const RAZORPAY_PROCESSOR = new InjectionToken<PaymentProcessor>(
  'RAZORPAY_PROCESSOR',
);

export const PAYMENT_PROCESSOR_BY_METHOD: Record<
  PaymentMethod,
  InjectionToken<PaymentProcessor>
> = {
  paypal: PAYPAL_PROCESSOR,
  stripe: STRIPE_PROCESSOR,
  razorpay: RAZORPAY_PROCESSOR,
};
