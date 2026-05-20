import React from 'react';

export default function CouponOption({ coupon, checked, onChange }) {
  return (
    <label className={`coupon-option ${checked ? 'is-selected' : ''}`}>
      <span>
        <b>{coupon.title}</b>
        <small>{coupon.description}</small>
      </span>
      <input type="radio" name="coupon" checked={checked} onChange={onChange} />
    </label>
  );
}
