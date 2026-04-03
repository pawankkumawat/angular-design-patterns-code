import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import {
  MockPayPalAdapter,
  MockRazorpayAdapter,
  MockStripeAdapter,
} from '../simple-factory-service/mock-payment-adapters';
import { SIMPLE_FACTORY_PARALLEL_IT } from '../simple-factory-service/simple-factory-parallel-it';
import { SimpleFactoryComponent } from './simple-factory.component';
import { PaymentMethod, PaymentProcessorFactory } from './payment-factory';

const DEFAULT_PAGE_TITLE = 'Simple Factory Design Pattern';

// describe('SimpleFactoryComponent', () => {
  describe('SimpleFactoryComponent with real adapters (PaymentProcessorFactory.create)', () => {
    let component: SimpleFactoryComponent;
    let fixture: ComponentFixture<SimpleFactoryComponent>;

    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [SimpleFactoryComponent],
        providers: [provideNoopAnimations()],
      }).compileComponents();

      fixture = TestBed.createComponent(SimpleFactoryComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });

    it(SIMPLE_FACTORY_PARALLEL_IT.processPaymentPayPal, () => {
      expect(component.selectedMethod()).toBe('paypal');
      component.processPayment();
      expect(component.result()?.adaptedFrom).toBe('PayPal Legacy API');
      expect(component.result()?.transactionId).toMatch(/^PP-[A-Z0-9]+$/);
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
      expect(component.refundResult()?.transactionId).toMatch(/^PPR-[A-Z0-9]+$/);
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
      expect(component.result()?.adaptedFrom).toBe('Razorpay API');
    });

    it(SIMPLE_FACTORY_PARALLEL_IT.stripeAfterMethodChange, () => {
      component.onMethodChange('stripe');
      component.processPayment();
      expect(component.result()?.adaptedFrom).toBe('Stripe Legacy API');
      expect(component.result()?.transactionId).toMatch(/^ch_[a-z0-9]+$/);
      expect(component.factoryLog().some((l) => l.includes('stripe'))).toBe(
        true,
      );
    });
  });
// })
  describe('with mock adapters (spy on PaymentProcessorFactory.create)', () => {
    let component: SimpleFactoryComponent;
    let fixture: ComponentFixture<SimpleFactoryComponent>;

    beforeEach(async () => {
      spyOn(PaymentProcessorFactory, 'create').and.callFake(
        (method: PaymentMethod) => {
          switch (method) {
            case 'paypal':
              return new MockPayPalAdapter();
            case 'stripe':
              return new MockStripeAdapter();
            case 'razorpay':
              return new MockRazorpayAdapter();
            default:
              throw new Error(`Unknown payment method: ${method}`);
          }
        },
      );

      await TestBed.configureTestingModule({
        imports: [SimpleFactoryComponent],
        providers: [provideNoopAnimations()],
      }).compileComponents();

      fixture = TestBed.createComponent(SimpleFactoryComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });

    it(SIMPLE_FACTORY_PARALLEL_IT.processPaymentPayPal, () => {
      expect(component.selectedMethod()).toBe('paypal');
      component.processPayment();
      expect(component.result()?.adaptedFrom).toBe('PayPalTestDouble');
      expect(component.result()?.transactionId).toBe('PP-TX-TEST-001');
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
      component.refundPayment();
      expect(component.refundResult()?.transactionId).toBe('PP-RF-TEST-001');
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
      expect(component.result()?.adaptedFrom).toBe('RazorpayTestDouble');
    });

    it(SIMPLE_FACTORY_PARALLEL_IT.stripeAfterMethodChange, () => {
      component.onMethodChange('stripe');
      component.processPayment();
      expect(component.result()?.adaptedFrom).toBe('StripeTestDouble');
      expect(component.result()?.transactionId).toBe('ST-TX-TEST-001');
      expect(component.factoryLog().some((l) => l.includes('stripe'))).toBe(
        true,
      );
    });
  });
// });
