/**
 * Single source for `it()` descriptions and their order. Used by
 * `simple-factory-service.component.spec` and both suites in `simple-factory.component.spec`.
 */
export const SIMPLE_FACTORY_PARALLEL_IT = {
  processPaymentPayPal: 'processPayment should use PayPal processor result',
  refundWhenNoTransactionId:
    'should not set refundResult when payment result has no transactionId',
  refundWhenNoPriorResult:
    'should not set refundResult when there is no prior payment result',
  refundReturnsTxId: 'refund should return refund transaction id',
  customHeader: 'should show custom header when headerText input is set',
  defaultTitle: 'should show default title when headerText is empty',
  shouldCreate: 'should create',
  processAndRefundE2e:
    'processPayment and refundPayment should succeed end-to-end',
  clearResultsOnMethodChange:
    'should clear results when method changes after payment',
  stripeAfterMethodChange:
    'should use Stripe processor result after method change',
} as const;
