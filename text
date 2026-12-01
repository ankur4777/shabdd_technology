import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const initialForm = {
  name: '',
  company: '',
  email: '',
  phone: '',
  website: '',
};

export default function AIChatbotForm({ onClose }) {
  const [formData, setFormData] = useState(initialForm);
  const [isComplete, setIsComplete] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsComplete(true);
  };

  if (isComplete) {
    return (
      <div className="ai-demo-success" role="status">
        <span>Thank you!</span>
        <h3>Your details are ready.</h3>
       
        <button type="button" className="ai-primary" onClick={onClose}>Close</button>
      </div>
    );
  }

  return (
    <form className="ai-demo-form" onSubmit={handleSubmit}>
      <label>
        <span>Full Name *</span>
        <input name="name" value={formData.name} onChange={handleChange} placeholder="Enter your full name" autoComplete="name" required />
      </label>

      <label>
        <span>Company *</span>
        <input name="company" value={formData.company} onChange={handleChange} placeholder="Enter company name" autoComplete="organization" required />
      </label>

      <label>
        <span>Work Email *</span>
        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="name@company.com" autoComplete="email" required />
      </label>

      <label>
        <span>Phone *</span>
        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Enter phone number" autoComplete="tel" required />
      </label>

      <label className="ai-demo-form-wide">
        <span>Company Website URL <small>(Optional)</small></span>
        <input type="url" name="website" value={formData.website} onChange={handleChange} placeholder="https://yourcompany.com" autoComplete="url" />
      </label>

      <button className="ai-demo-submit" type="submit">
        Submit Request <ArrowRight size={18} />
      </button>
    </form>
  );
}
