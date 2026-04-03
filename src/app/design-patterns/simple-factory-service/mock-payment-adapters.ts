import {
  PaymentProcessor,
  PaymentResult,
} from '../adapter/payment-interfaces';

/** Shared test doubles for specs (DI override or static-factory spy). */
export class MockPayPalAdapter implements PaymentProcessor {
  processPayment(): PaymentResult {
    return {
      success: true,
      transactionId: 'PP-TX-TEST-001',
      message: 'Test PayPal payment',
      adaptedFrom: 'PayPalTestDouble',
      logs: [],
    };
  }

  refundPayment(): PaymentResult {
    return {
      success: true,
      transactionId: 'PP-RF-TEST-001',
      message: 'Test PayPal refund',
      adaptedFrom: 'PayPalTestDouble',
      logs: [],
    };
  }

  getPaymentStatus(): string {
    return 'paypal-test-status';
  }
}

export class MockStripeAdapter implements PaymentProcessor {
  processPayment(): PaymentResult {
    return {
      success: true,
      transactionId: 'ST-TX-TEST-001',
      message: 'Test Stripe payment',
      adaptedFrom: 'StripeTestDouble',
      logs: [],
    };
  }

  refundPayment(): PaymentResult {
    return {
      success: true,
      transactionId: 'ST-RF-TEST-001',
      message: 'Test Stripe refund',
      adaptedFrom: 'StripeTestDouble',
      logs: [],
    };
  }

  getPaymentStatus(): string {
    return 'stripe-test-status';
  }
}

export class MockRazorpayAdapter implements PaymentProcessor {
  processPayment(): PaymentResult {
    return {
      success: true,
      transactionId: 'RZ-TX-TEST-001',
      message: 'Test Razorpay payment',
      adaptedFrom: 'RazorpayTestDouble',
      logs: [],
    };
  }

  refundPayment(): PaymentResult {
    return {
      success: true,
      transactionId: 'RZ-RF-TEST-001',
      message: 'Test Razorpay refund',
      adaptedFrom: 'RazorpayTestDouble',
      logs: [],
    };
  }

  getPaymentStatus(): string {
    return 'razorpay-test-status';
  }
}
