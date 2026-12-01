import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const contactApiUrl = process.env.REACT_APP_CONTACT_API_URL
  || (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://127.0.0.1:8000/api/contact'
    : 'https://shabddtechnology.in/api/contact');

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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch(contactApiUrl, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          company: formData.company.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          website: formData.website.trim() || null,
          subject: 'AI Chatbot Demo Request',
          message: 'Submitted from the AI Chatbot demo form.',
        }),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(result?.message || 'Unable to send your request.');
      }

      setFormData(initialForm);
      setIsComplete(true);
    } catch (error) {
      setSubmitError(error.message || 'Unable to send your request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isComplete) {
    return (
      <div className="ai-demo-success" role="status">
        <span>Thank you!</span>
        <h3>Your demo request has been sent.</h3>
        <p>Our team will contact you shortly.</p>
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

      {submitError && <p className="ai-demo-error" role="alert">{submitError}</p>}

      <button className="ai-demo-submit" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Sending...' : 'Submit Request'}
        {!isSubmitting && <ArrowRight size={18} />}
      </button>
    </form>
  );
}
