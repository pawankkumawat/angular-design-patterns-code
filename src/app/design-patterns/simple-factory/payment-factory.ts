import {
  PaymentProcessor,
  PayPalAdapter,
  StripeAdapter,
  RazorpayAdapter,
} from '../adapter/payment-interfaces';

export type PaymentMethod = 'paypal' | 'stripe' | 'razorpay';

export class PaymentProcessorFactory {

  static create(method: PaymentMethod): PaymentProcessor {
    switch (method) {
      case 'paypal':
        return new PayPalAdapter();
      case 'stripe':
        return new StripeAdapter();
      case 'razorpay':
        return new RazorpayAdapter();
      default:
        throw new Error(`Unknown payment method: ${method}`);
    }
  }
}
