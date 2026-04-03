import { Injectable } from '@angular/core';

// ==========================================
// TARGET INTERFACE - What our application expects
// ==========================================
export interface PaymentProcessor {
  processPayment(amount: number, currency: string, description: string): PaymentResult;
  refundPayment(transactionId: string, amount: number): PaymentResult;
  getPaymentStatus(transactionId: string): string;
}

export interface PaymentResult {
  success: boolean;
  transactionId: string;
  message: string;
  adaptedFrom: string;
  logs: string[];
}

// ==========================================
// ADAPTEE 1 - Legacy PayPal API (incompatible interface)
// ==========================================
export class PayPalLegacyService {
  makePayment(recipientEmail: string, amountInCents: number, memo: string): { status: string; confirmationCode: string } {
    return {
      status: 'COMPLETED',
      confirmationCode: 'PP-' + Math.random().toString(36).substring(2, 10).toUpperCase(),
    };
  }

  issueRefund(confirmationCode: string, refundAmountInCents: number): { refundStatus: string; refundCode: string } {
    return {
      refundStatus: 'REFUNDED',
      refundCode: 'PPR-' + Math.random().toString(36).substring(2, 10).toUpperCase(),
    };
  }

  checkStatus(confirmationCode: string): string {
    return 'PayPal Status: COMPLETED';
  }
}

// ==========================================
// ADAPTEE 2 - Legacy Stripe API (incompatible interface)
// ==========================================
export class StripeLegacyService {
  createCharge(tokenId: string, amountInSmallestUnit: number, currencyCode: string, metadata: Record<string, string>): { id: string; paid: boolean; receipt_url: string } {
    return {
      id: 'ch_' + Math.random().toString(36).substring(2, 14),
      paid: true,
      receipt_url: 'https://stripe.com/receipt/' + Math.random().toString(36).substring(2, 8),
    };
  }

  createRefund(chargeId: string, amountInSmallestUnit: number): { id: string; status: string } {
    return {
      id: 're_' + Math.random().toString(36).substring(2, 14),
      status: 'succeeded',
    };
  }

  retrieveCharge(chargeId: string): { id: string; status: string; paid: boolean } {
    return { id: chargeId, status: 'succeeded', paid: true };
  }
}

// ==========================================
// ADAPTEE 3 - Razorpay API (incompatible interface)
// ==========================================
export class RazorpayService {
  createOrder(amountInPaise: number, currencyISO: string, receipt: string, notes: Record<string, string>): { id: string; status: string; amount_paid: number } {
    return {
      id: 'order_' + Math.random().toString(36).substring(2, 14),
      status: 'paid',
      amount_paid: amountInPaise,
    };
  }

  initiateRefund(paymentId: string, amountInPaise: number, speed: string): { id: string; status: string } {
    return {
      id: 'rfnd_' + Math.random().toString(36).substring(2, 14),
      status: 'processed',
    };
  }

  fetchPayment(paymentId: string): { id: string; status: string; method: string } {
    return { id: paymentId, status: 'captured', method: 'upi' };
  }
}

// ==========================================
// ADAPTER 1 - Adapts PayPal legacy to PaymentProcessor
// ==========================================
@Injectable()
export class PayPalAdapter implements PaymentProcessor {
  private legacyService = new PayPalLegacyService();

  processPayment(amount: number, currency: string, description: string): PaymentResult {
    const logs: string[] = [];

    logs.push(`[PayPalAdapter] Received: processPayment($${amount}, "${currency}", "${description}")`);
    const amountInCents = Math.round(amount * 100);
    logs.push(`[PayPalAdapter] Converting amount $${amount} → ${amountInCents} cents`);
    logs.push(`[PayPalAdapter] Calling legacy: makePayment("merchant@store.com", ${amountInCents}, "${description}")`);

    const result = this.legacyService.makePayment('merchant@store.com', amountInCents, description);

    logs.push(`[PayPalAdapter] Legacy returned: status="${result.status}", confirmationCode="${result.confirmationCode}"`);
    logs.push(`[PayPalAdapter] Adapting response to PaymentResult interface`);

    return {
      success: result.status === 'COMPLETED',
      transactionId: result.confirmationCode,
      message: `PayPal payment ${result.status.toLowerCase()} for $${amount} ${currency}`,
      adaptedFrom: 'PayPal Legacy API',
      logs,
    };
  }

  refundPayment(transactionId: string, amount: number): PaymentResult {
    const logs: string[] = [];

    logs.push(`[PayPalAdapter] Received: refundPayment("${transactionId}", $${amount})`);
    const amountInCents = Math.round(amount * 100);
    logs.push(`[PayPalAdapter] Converting amount $${amount} → ${amountInCents} cents`);
    logs.push(`[PayPalAdapter] Calling legacy: issueRefund("${transactionId}", ${amountInCents})`);

    const result = this.legacyService.issueRefund(transactionId, amountInCents);

    logs.push(`[PayPalAdapter] Legacy returned: refundStatus="${result.refundStatus}", refundCode="${result.refundCode}"`);

    return {
      success: result.refundStatus === 'REFUNDED',
      transactionId: result.refundCode,
      message: `PayPal refund ${result.refundStatus.toLowerCase()} for $${amount}`,
      adaptedFrom: 'PayPal Legacy API',
      logs,
    };
  }

  getPaymentStatus(transactionId: string): string {
    return this.legacyService.checkStatus(transactionId);
  }
}

// ==========================================
// ADAPTER 2 - Adapts Stripe legacy to PaymentProcessor
// ==========================================
@Injectable()
export class StripeAdapter implements PaymentProcessor {
  private legacyService = new StripeLegacyService();

  processPayment(amount: number, currency: string, description: string): PaymentResult {
    const logs: string[] = [];

    logs.push(`[StripeAdapter] Received: processPayment($${amount}, "${currency}", "${description}")`);
    const amountInSmallestUnit = Math.round(amount * 100);
    logs.push(`[StripeAdapter] Converting amount $${amount} → ${amountInSmallestUnit} smallest unit`);
    logs.push(`[StripeAdapter] Calling legacy: createCharge("tok_visa", ${amountInSmallestUnit}, "${currency.toLowerCase()}", { description })`);

    const result = this.legacyService.createCharge('tok_visa', amountInSmallestUnit, currency.toLowerCase(), { description });

    logs.push(`[StripeAdapter] Legacy returned: id="${result.id}", paid=${result.paid}`);
    logs.push(`[StripeAdapter] Adapting response to PaymentResult interface`);

    return {
      success: result.paid,
      transactionId: result.id,
      message: `Stripe charge ${result.paid ? 'succeeded' : 'failed'} for $${amount} ${currency}`,
      adaptedFrom: 'Stripe Legacy API',
      logs,
    };
  }

  refundPayment(transactionId: string, amount: number): PaymentResult {
    const logs: string[] = [];

    logs.push(`[StripeAdapter] Received: refundPayment("${transactionId}", $${amount})`);
    const amountInSmallestUnit = Math.round(amount * 100);
    logs.push(`[StripeAdapter] Converting amount $${amount} → ${amountInSmallestUnit} smallest unit`);
    logs.push(`[StripeAdapter] Calling legacy: createRefund("${transactionId}", ${amountInSmallestUnit})`);

    const result = this.legacyService.createRefund(transactionId, amountInSmallestUnit);

    logs.push(`[StripeAdapter] Legacy returned: id="${result.id}", status="${result.status}"`);

    return {
      success: result.status === 'succeeded',
      transactionId: result.id,
      message: `Stripe refund ${result.status} for $${amount}`,
      adaptedFrom: 'Stripe Legacy API',
      logs,
    };
  }

  getPaymentStatus(transactionId: string): string {
    const charge = this.legacyService.retrieveCharge(transactionId);
    return `Stripe Status: ${charge.status} (paid: ${charge.paid})`;
  }
}

// ==========================================
// ADAPTER 3 - Adapts Razorpay to PaymentProcessor
// ==========================================
@Injectable()
export class RazorpayAdapter implements PaymentProcessor {
  private legacyService = new RazorpayService();

  processPayment(amount: number, currency: string, description: string): PaymentResult {
    const logs: string[] = [];

    logs.push(`[RazorpayAdapter] Received: processPayment($${amount}, "${currency}", "${description}")`);
    const amountInPaise = Math.round(amount * 100);
    logs.push(`[RazorpayAdapter] Converting amount $${amount} → ${amountInPaise} paise`);
    const receipt = 'rcpt_' + Date.now();
    logs.push(`[RazorpayAdapter] Calling legacy: createOrder(${amountInPaise}, "${currency}", "${receipt}", { description })`);

    const result = this.legacyService.createOrder(amountInPaise, currency, receipt, { description });

    logs.push(`[RazorpayAdapter] Legacy returned: id="${result.id}", status="${result.status}", amount_paid=${result.amount_paid}`);
    logs.push(`[RazorpayAdapter] Adapting response to PaymentResult interface`);

    return {
      success: result.status === 'paid',
      transactionId: result.id,
      message: `Razorpay order ${result.status} for $${amount} ${currency}`,
      adaptedFrom: 'Razorpay API',
      logs,
    };
  }

  refundPayment(transactionId: string, amount: number): PaymentResult {
    const logs: string[] = [];

    logs.push(`[RazorpayAdapter] Received: refundPayment("${transactionId}", $${amount})`);
    const amountInPaise = Math.round(amount * 100);
    logs.push(`[RazorpayAdapter] Converting amount $${amount} → ${amountInPaise} paise`);
    logs.push(`[RazorpayAdapter] Calling legacy: initiateRefund("${transactionId}", ${amountInPaise}, "normal")`);

    const result = this.legacyService.initiateRefund(transactionId, amountInPaise, 'normal');

    logs.push(`[RazorpayAdapter] Legacy returned: id="${result.id}", status="${result.status}"`);

    return {
      success: result.status === 'processed',
      transactionId: result.id,
      message: `Razorpay refund ${result.status} for $${amount}`,
      adaptedFrom: 'Razorpay API',
      logs,
    };
  }

  getPaymentStatus(transactionId: string): string {
    const payment = this.legacyService.fetchPayment(transactionId);
    return `Razorpay Status: ${payment.status} (method: ${payment.method})`;
  }
}
