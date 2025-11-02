const validateContactForm = (data) => {
  const errors = {};

  if (!data.firstName || data.firstName.trim().length === 0) {
    errors.firstName = 'First name is required';
  } else if (data.firstName.length < 2) {
    errors.firstName = 'First name must be at least 2 characters';
  }

  if (!data.lastName || data.lastName.trim().length === 0) {
    errors.lastName = 'Last name is required';
  } else if (data.lastName.length < 2) {
    errors.lastName = 'Last name must be at least 2 characters';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email)) {
    errors.email = 'Valid email is required';
  }

  if (data.phoneNumber && data.phoneNumber.trim().length > 0) {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(data.phoneNumber)) {
      errors.phoneNumber = 'Invalid phone number format';
    }
  }

  const validServiceTypes = [
    'Web Application Security Audits',
    'Cloud Security Assessments',
    'PCI DSS Gap Assessments',
    'Security Awareness Training',
  ];

  if (!data.serviceType || !validServiceTypes.includes(data.serviceType)) {
    errors.serviceType = 'Valid service type is required';
  }

  if (!data.message || data.message.trim().length === 0) {
    errors.message = 'Message is required';
  } else if (data.message.length < 10) {
    errors.message = 'Message must be at least 10 characters';
  }

  if (!data.termsAccepted || data.termsAccepted !== true) {
    errors.termsAccepted = 'You must accept the terms';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

module.exports = {
  validateContactForm,
};
