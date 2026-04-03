import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { SimpleFactoryServiceComponent } from './simple-factory-service.component';
import { PaymentProcessorFactoryService } from './payment-processor-factory.service';
import {
  PAYPAL_PROCESSOR,
  RAZORPAY_PROCESSOR,
  STRIPE_PROCESSOR,
} from './payment-processor.tokens';
import { SIMPLE_FACTORY_PARALLEL_IT } from './simple-factory-parallel-it';
import { PayPalAdapter, StripeAdapter, RazorpayAdapter } from '../adapter/payment-interfaces';
import { MockPayPalAdapter, MockStripeAdapter, MockRazorpayAdapter } from './mock-payment-adapters';

/**
 * Swap `useClass` between real adapters and `Mock*Adapter` from `./mock-payment-adapters`.
 * Expectations use matchers that accept both (e.g. real `PayPal Legacy API` vs stub `PayPalTestDouble`).
 */
const DEFAULT_PAGE_TITLE = 'Simple Factory + Angular DI';

describe('SimpleFactoryServiceComponent', () => {
  let component: SimpleFactoryServiceComponent;
  let fixture: ComponentFixture<SimpleFactoryServiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimpleFactoryServiceComponent],
      providers: [provideNoopAnimations()],
    })
      .overrideComponent(SimpleFactoryServiceComponent, {
        set: {
          providers: [
            PaymentProcessorFactoryService,
            { provide: PAYPAL_PROCESSOR, useClass: MockPayPalAdapter},
            { provide: STRIPE_PROCESSOR, useClass: MockStripeAdapter},
            { provide: RAZORPAY_PROCESSOR, useClass: MockRazorpayAdapter}
          ],
        },
      })
      .compileComponents();

    fixture = TestBed.createComponent(SimpleFactoryServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it(SIMPLE_FACTORY_PARALLEL_IT.processPaymentPayPal, () => {
    expect(component.selectedMethod()).toBe('paypal');
    component.processPayment();
    expect(component.result()?.adaptedFrom).toMatch(/PayPal/);
    expect(component.result()?.transactionId).toMatch(/^PP-/);
  });

  it(SIMPLE_FACTORY_PARALLEL_IT.refundWhenNoTransactionId, () => {
    component.result.set({
      success: true,
      transactionId: '',
      message: 'test',
      adaptedFrom: 'test',
      logs: [],
    });

    component.refundPayment();

    expect(component.refundResult()).toBeNull();
  });

  it(SIMPLE_FACTORY_PARALLEL_IT.refundWhenNoPriorResult, () => {
    component.refundPayment();
    expect(component.refundResult()).toBeNull();
  });

  it(SIMPLE_FACTORY_PARALLEL_IT.refundReturnsTxId, () => {
    component.processPayment();
    const paymentTxId = component.result()!.transactionId;
    component.refundPayment();
    expect(component.refundResult()?.transactionId).toBeTruthy();
    expect(component.refundResult()?.transactionId).not.toBe(paymentTxId);
    expect(component.refundResult()?.transactionId).toMatch(
      /^(PPR-[A-Z0-9]+|PP-RF-)/,
    );
  });

  it(SIMPLE_FACTORY_PARALLEL_IT.customHeader, () => {
    fixture.componentRef.setInput('headerText', 'Custom Header');
    fixture.detectChanges();
    const h1 = fixture.nativeElement.querySelector('h1');
    expect(h1.textContent).toContain('Custom Header');
  });

  it(SIMPLE_FACTORY_PARALLEL_IT.defaultTitle, () => {
    const h1 = fixture.nativeElement.querySelector('h1');
    expect(h1.textContent).toContain(DEFAULT_PAGE_TITLE);
  });

  it(SIMPLE_FACTORY_PARALLEL_IT.shouldCreate, () => {
    expect(component).toBeTruthy();
  });

  it(SIMPLE_FACTORY_PARALLEL_IT.processAndRefundE2e, () => {
    component.processPayment();
    expect(component.result()?.success).toBe(true);
    component.refundPayment();
    expect(component.refundResult()?.success).toBe(true);
  });

  it(SIMPLE_FACTORY_PARALLEL_IT.clearResultsOnMethodChange, () => {
    component.processPayment();
    component.refundPayment();
    component.onMethodChange('razorpay');
    expect(component.result()).toBeNull();
    expect(component.refundResult()).toBeNull();
    component.processPayment();
    expect(component.result()?.adaptedFrom).toMatch(/Razorpay/);
  });

  it(SIMPLE_FACTORY_PARALLEL_IT.stripeAfterMethodChange, () => {
    component.onMethodChange('stripe');
    component.processPayment();
    expect(component.result()?.adaptedFrom).toMatch(/Stripe/);
    expect(component.result()?.transactionId).toMatch(
      /^(ch_[a-z0-9]+|ST-TX-TEST-001)$/,
    );
    expect(component.factoryLog().some((l) => l.includes('stripe'))).toBe(
      true,
    );
  });
});
