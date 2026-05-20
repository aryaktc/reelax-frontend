import React from 'react';
import Button from '../common/Button.jsx';
import { ChevronDownIcon, TagIcon, WalletIcon } from '../common/Icons.jsx';
import CouponOption from './CouponOption.jsx';

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
});

function formatAmount(value, showDecimals = false) {
  return currency.format(value).replace('₹', '₹').replace(/\.00$/, showDecimals ? '.00' : '');
}

export default function OrderSummary({
  plan,
  onPlanUpgrade,
  totals,
  coupons,
  selectedCoupon,
  onCouponSelect,
  couponInput,
  onCouponInput,
}) {
  return (
    <aside className="order-column" aria-label="Order summary">
      <section className="panel plan-panel">
        <h2>Order Summary</h2>
        <div className="plan-card">
          <div>
            <strong>{formatAmount(plan.price)}</strong>
            <span>/month</span>
            <p>Includes {plan.credits} credits/mo.</p>
          </div>
          <div className="selected-plan">
            <span>Selected Plan</span>
            <b>{plan.name}</b>
          </div>
        </div>
        <button className="outline-pill" type="button" onClick={onPlanUpgrade}>
          <span>⊕</span>
          Upgrade to Growth Plan
        </button>
      </section>

      <section className="panel payment-panel">
        <div className="wallet-row">
          <WalletIcon />
          <div>
            <b>Wallet Balance</b>
            <span>₹500.00 available</span>
          </div>
          <Button variant="ghost">Apply</Button>
        </div>

        <div className="coupon-block">
          <button className="coupon-heading" type="button">
            <span>
              <TagIcon />
              Apply Coupon
            </span>
            <ChevronDownIcon />
          </button>
          <div className="coupon-input">
            <input
              value={couponInput}
              placeholder="Enter coupon code"
              onChange={(event) => onCouponInput(event.target.value)}
            />
            <Button variant="ghost">Apply</Button>
          </div>
          <div className="coupon-options">
            {coupons.map((coupon) => (
              <CouponOption
                key={coupon.id}
                coupon={coupon}
                checked={selectedCoupon === coupon.id}
                onChange={() => onCouponSelect(coupon.id)}
              />
            ))}
          </div>
        </div>

        <dl className="price-list">
          <div>
            <dt>Subtotal</dt>
            <dd>{formatAmount(totals.subtotal, true)}</dd>
          </div>
          <div>
            <dt>Tax (18% GST)</dt>
            <dd>{formatAmount(totals.tax)}</dd>
          </div>
        </dl>
        <div className="total-row">
          <span>Total due today</span>
          <strong>{formatAmount(totals.total, true)}</strong>
        </div>
        <Button className="payment-button">Proceed to Payment</Button>
      </section>
    </aside>
  );
}
