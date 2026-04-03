import { TestBed } from '@angular/core/testing';
import {
  PayPalAdapter,
  RazorpayAdapter,
  StripeAdapter,
} from '../adapter/payment-interfaces';
import { PaymentProcessorFactoryService } from './payment-processor-factory.service';
import {
  PaymentMethod,
  PAYPAL_PROCESSOR,
  RAZORPAY_PROCESSOR,
  STRIPE_PROCESSOR,
} from './payment-processor.tokens';

describe('PaymentProcessorFactoryService', () => {
  let factory: PaymentProcessorFactoryService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        PaymentProcessorFactoryService,
        { provide: PAYPAL_PROCESSOR, useClass: PayPalAdapter },
        { provide: STRIPE_PROCESSOR, useClass: StripeAdapter },
        { provide: RAZORPAY_PROCESSOR, useClass: RazorpayAdapter },
      ],
    });
    factory = TestBed.inject(PaymentProcessorFactoryService);
  });

  it('create(paypal) returns PayPalAdapter', () => {
    expect(factory.create('paypal')).toEqual(jasmine.any(PayPalAdapter));
  });

  it('create(stripe) returns StripeAdapter', () => {
    expect(factory.create('stripe')).toEqual(jasmine.any(StripeAdapter));
  });

  it('create(razorpay) returns RazorpayAdapter', () => {
    expect(factory.create('razorpay')).toEqual(jasmine.any(RazorpayAdapter));
  });

  it('paypal exposes PaymentProcessor behavior', () => {
    const result = factory.create('paypal').processPayment(10, 'USD', 'test');
    expect(result.adaptedFrom).toBe('PayPal Legacy API');
  });

  it('throws for unknown payment method', () => {
    expect(() => factory.create('unknown' as PaymentMethod)).toThrowError(
      /Unknown payment method: unknown/,
    );
  });
});
