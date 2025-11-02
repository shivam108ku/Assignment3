const slugify = (str) => {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
};

const validateCreateBlog = (data) => {
  const errors = {};

  // Title validation
  if (!data.title || data.title.trim().length === 0) {
    errors.title = 'Title is required';
  } else if (data.title.length < 5) {
    errors.title = 'Title must be at least 5 characters';
  } else if (data.title.length > 200) {
    errors.title = 'Title cannot exceed 200 characters';
  }

  // Description validation
  if (!data.description || data.description.trim().length === 0) {
    errors.description = 'Description is required';
  } else if (data.description.length < 20) {
    errors.description = 'Description must be at least 20 characters';
  } else if (data.description.length > 500) {
    errors.description = 'Description cannot exceed 500 characters';
  }

  // Content validation
  if (!data.content || data.content.trim().length === 0) {
    errors.content = 'Content is required';
  } else if (data.content.length < 50) {
    errors.content = 'Content must be at least 50 characters';
  }

  // Category validation
  const validCategories = ['Technology', 'Security', 'Business', 'Tutorial', 'News', 'Other'];
  if (!data.category || !validCategories.includes(data.category)) {
    errors.category = `Category must be one of: ${validCategories.join(', ')}`;
  }

  // Tags validation (optional)
  if (data.tags && Array.isArray(data.tags)) {
    if (data.tags.length > 10) {
      errors.tags = 'Cannot have more than 10 tags';
    }
    data.tags.forEach((tag, index) => {
      if (tag.length > 50) {
        errors[`tags[${index}]`] = 'Tag cannot exceed 50 characters';
      }
    });
  }

  // Status validation
  if (data.status && !['draft', 'published'].includes(data.status)) {
    errors.status = 'Status must be draft or published';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

const validateUpdateBlog = (data) => {
  return validateCreateBlog(data);
};

module.exports = {
  validateCreateBlog,
  validateUpdateBlog,
  slugify,
};
