import { useState } from 'react';
import { useSubmitContact } from '../hooks/useBlogs';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    serviceType: 'Web Application Security Audits',
    message: '',
    termsAccepted: false,
  });

  const submitMutation = useSubmitContact();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    submitMutation.mutate(formData, {
      onSuccess: () => {
        alert('✅ Thank you! We will get back to you soon.');
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phoneNumber: '',
          serviceType: 'Web Application Security Audits',
          message: '',
          termsAccepted: false,
        });
      },
      onError: (error) => {
        alert('❌ Failed to submit: ' + error.message);
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
      {/* Name Row */}
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            First Name *
          </label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
            placeholder="John"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            Last Name *
          </label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
            placeholder="Doe"
          />
        </div>
      </div>

      {/* Email & Phone */}
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            Email *
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
            placeholder="john@example.com"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
            placeholder="+1 (555) 000-0000"
          />
        </div>
      </div>

      {/* Service Type */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          Service Type *
        </label>
        <select
          name="serviceType"
          value={formData.serviceType}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
        >
          <option>Web Application Security Audits</option>
          <option>Cloud Security Assessments</option>
          <option>PCI DSS Gap Assessments</option>
          <option>Security Awareness Training</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          Message *
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows="5"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
          placeholder="Tell us about your project..."
        />
      </div>

      {/* Terms Checkbox */}
      <div className="flex items-center">
        <input
          type="checkbox"
          name="termsAccepted"
          checked={formData.termsAccepted}
          onChange={handleChange}
          required
          className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-600"
        />
        <label className="ml-3 text-sm text-gray-600">
          I accept the Terms & Conditions
        </label>
      </div>

      {/* Error/Success Messages */}
      {submitMutation.isError && (
        <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          ❌ {submitMutation.error?.message}
        </div>
      )}
      {submitMutation.isSuccess && (
        <div className="p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
          ✅ Form submitted successfully!
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={submitMutation.isPending}
        className="w-full btn-primary justify-center disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {submitMutation.isPending ? 'Submitting...' : 'Book Your Call'}
      </button>
    </form>
  );
}
