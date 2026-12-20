'use client';
import { useState } from 'react';

export default function Enquiry({ product = '' }) {
  const [status, setStatus] = useState('');
  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = ['Fanvil product enquiry', ...Array.from(f.entries()).map(([k, v]) => `${k}: ${v}`)].join('\n\n');
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
    const a = document.createElement('a');
    a.href = url; a.download = 'fanvil-product-enquiry.txt'; a.click();
    URL.revokeObjectURL(url);
    setStatus('Your enquiry has been downloaded. Share it with your sales contact — it has not been submitted online.');
  }
  return (
    <form onSubmit={submit} className="form">
      <h3>Prepare a product enquiry</h3>
      <p className="muted">Save your requirements to share with your sales contact.</p>
      <div className="form-row">
        <label>Your name<input name="Name" autoComplete="name" required /></label>
        <label>Email address<input type="email" name="Email" autoComplete="email" required /></label>
      </div>
      <div className="form-row">
        <label>Company<input name="Company" autoComplete="organization" /></label>
        <label>Product or solution<input name="Product" defaultValue={product} /></label>
      </div>
      <label>Project requirements<textarea name="Requirements" rows="5" required placeholder="Quantities, application, installation needs…" /></label>
      <button className="btn btn-red">Download enquiry</button>
      <p role="status" className="muted">{status}</p>
    </form>
  );
}
