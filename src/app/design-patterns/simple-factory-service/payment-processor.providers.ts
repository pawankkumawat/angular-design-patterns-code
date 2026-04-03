import { Provider } from '@angular/core';
import {
  PayPalAdapter,
  RazorpayAdapter,
  StripeAdapter,
} from '../adapter/payment-interfaces';
import { PaymentProcessorFactoryService } from './payment-processor-factory.service';
import {
  PAYPAL_PROCESSOR,
  RAZORPAY_PROCESSOR,
  STRIPE_PROCESSOR,
} from './payment-processor.tokens';

/** Real adapters — swap for mocks in tests via TestBed providers. */
export function provideRealPaymentProcessors(): Provider[] {
  return [
    PaymentProcessorFactoryService,
    { provide: PAYPAL_PROCESSOR, useClass: PayPalAdapter },
    { provide: STRIPE_PROCESSOR, useClass: StripeAdapter },
    { provide: RAZORPAY_PROCESSOR, useClass: RazorpayAdapter },
  ];
}
