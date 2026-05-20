import React from 'react';
import Button from '../common/Button.jsx';
import SelectField from './SelectField.jsx';
import TextField from './TextField.jsx';

const fieldRows = [
  [
    { key: 'companyName', label: 'Company Name', placeholder: 'Company Name' },
    { key: 'email', label: 'Email', placeholder: 'Email' },
  ],
  [
    { key: 'gstNumber', label: 'GST Number (Optional)', placeholder: 'GST Number' },
    { key: 'panNumber', label: 'PAN Number (Optional)', placeholder: 'PAN Number' },
  ],
  [
    { key: 'premise', label: 'Premise/House no.', placeholder: 'Premise/House no.' },
    { key: 'street', label: 'Street', placeholder: 'Street' },
  ],
];

export default function BillingForm({ values, onChange }) {
  const updateField = (key, value) => {
    onChange((current) => ({ ...current, [key]: value }));
  };

  return (
    <section className="panel billing-panel" aria-labelledby="billing-title">
      <h1 id="billing-title">Review your details</h1>
      <h2>Billing Information</h2>

      <div className="billing-form">
        {fieldRows.map((row) =>
          row.map((field) => (
            <TextField
              key={field.key}
              label={field.label}
              value={values[field.key]}
              placeholder={field.placeholder}
              onChange={(event) => updateField(field.key, event.target.value)}
            />
          )),
        )}

        <SelectField
          label="State"
          value={values.state}
          placeholder="Select state"
          options={['Karnataka', 'Maharashtra', 'Delhi', 'Tamil Nadu']}
          onChange={(event) => updateField('state', event.target.value)}
        />
        <SelectField
          label="City"
          value={values.city}
          placeholder="Select city"
          options={['Bengaluru', 'Mumbai', 'New Delhi', 'Chennai']}
          onChange={(event) => updateField('city', event.target.value)}
        />
        <TextField
          label="Country"
          value={values.country}
          placeholder="Country"
          onChange={(event) => updateField('country', event.target.value)}
        />
        <TextField
          label="Pin Code"
          value={values.pinCode}
          placeholder="Pincode"
          onChange={(event) => updateField('pinCode', event.target.value)}
        />
      </div>

      <div className="form-actions">
        <Button variant="secondary">Cancel</Button>
        <Button>Save Details</Button>
      </div>
    </section>
  );
}
