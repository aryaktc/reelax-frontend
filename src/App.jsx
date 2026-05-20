import React from 'react';
import { useMemo, useState } from 'react';
import Layout from './components/layout/Layout.jsx';
import BackLink from './components/common/BackLink.jsx';
import BillingForm from './components/billing/BillingForm.jsx';
import OrderSummary from './components/order/OrderSummary.jsx';
import { coupons, initialBillingDetails, plans } from './data/checkoutData.js';

export default function App() {
  const [billingDetails, setBillingDetails] = useState(initialBillingDetails);
  const [selectedCoupon, setSelectedCoupon] = useState('WELCOME20');
  const [couponInput, setCouponInput] = useState('');
  const [selectedPlan, setSelectedPlan] = useState(plans[0]);

  const checkoutTotal = useMemo(() => {
    const subtotal = selectedPlan.price;
    const tax = Math.round(subtotal * 0.18 * 100) / 100;
    return { subtotal, tax, total: subtotal + tax };
  }, [selectedPlan]);

  return (
    <Layout>
      <main className="checkout-page" aria-label="Checkout review page">
        <BackLink label="Back to plans" />
        <div className="checkout-grid">
          <BillingForm values={billingDetails} onChange={setBillingDetails} />
          <OrderSummary
            plan={selectedPlan}
            plans={plans}
            onPlanUpgrade={() => setSelectedPlan(plans[1])}
            totals={checkoutTotal}
            coupons={coupons}
            selectedCoupon={selectedCoupon}
            onCouponSelect={setSelectedCoupon}
            couponInput={couponInput}
            onCouponInput={setCouponInput}
          />
        </div>
      </main>
    </Layout>
  );
}
