import {
  PayPalAdapter,
  RazorpayAdapter,
  StripeAdapter,
} from '../adapter/payment-interfaces';
import { PaymentProcessorFactory, PaymentMethod } from './payment-factory';

describe('PaymentProcessorFactory.create', () => {
  it('should return a PayPalAdapter for paypal', () => {
    const processor = PaymentProcessorFactory.create('paypal');
    expect(processor).toEqual(jasmine.any(PayPalAdapter));
  });

  it('should return a StripeAdapter for stripe', () => {
    const processor = PaymentProcessorFactory.create('stripe');
    expect(processor).toEqual(jasmine.any(StripeAdapter));
  });

  it('should return a RazorpayAdapter for razorpay', () => {
    const processor = PaymentProcessorFactory.create('razorpay');
    expect(processor).toEqual(jasmine.any(RazorpayAdapter));
  });

  it('should expose PaymentProcessor behavior for paypal', () => {
    const processor = PaymentProcessorFactory.create('paypal');
    const result = processor.processPayment(10, 'USD', 'test');
    expect(result.adaptedFrom).toBe('PayPal Legacy API');
  });

  it('should throw for an unknown payment method', () => {
    expect(() =>
      PaymentProcessorFactory.create('unknown' as PaymentMethod),
    ).toThrowError(/Unknown payment method: unknown/);
  });
});
