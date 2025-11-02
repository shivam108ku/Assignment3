const { prisma } = require('../config/database');
const { validateContactForm } = require('../validators/contactValidators');
const { successResponse, errorResponse } = require('../utils/responses');

// Submit contact form (PUBLIC - no auth needed)
exports.submitContactForm = async (req, res, next) => {
  try {
    const { firstName, lastName, email, phoneNumber, serviceType, message, termsAccepted } =
      req.body;

    // Validate input
    const validation = validateContactForm({
      firstName,
      lastName,
      email,
      phoneNumber,
      serviceType,
      message,
      termsAccepted,
    });

    if (!validation.isValid) {
      return res.status(400).json(
        errorResponse('Validation failed', 400, validation.errors)
      );
    }

    // Create contact submission in database
    const submission = await prisma.contactSubmission.create({
      data: {
        firstName,
        lastName,
        email,
        phoneNumber: phoneNumber || null,
        serviceType,
        message,
        termsAccepted,
      },
    });

    res.status(201).json(
      successResponse(
        {
          id: submission.id,
          message: 'Thank you for contacting us! We will get back to you within 24 hours.',
        },
        'Contact form submitted successfully',
        201
      )
    );
  } catch (error) {
    console.error('Contact submission error:', error);
    next(error);
  }
};

// Get all contact submissions (ADMIN ONLY - requires auth)
exports.getAllSubmissions = async (req, res, next) => {
  try {
    const submissions = await prisma.contactSubmission.findMany({
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json(
      successResponse(submissions, 'Contact submissions retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

// Get submission by ID (ADMIN ONLY)
exports.getSubmissionById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const submission = await prisma.contactSubmission.findUnique({
      where: { id: parseInt(id) },
    });

    if (!submission) {
      return res.status(404).json(
        errorResponse('Submission not found', 404)
      );
    }

    res.status(200).json(
      successResponse(submission, 'Submission retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

// Get all submissions by email (ADMIN ONLY)
exports.getSubmissionsByEmail = async (req, res, next) => {
  try {
    const { email } = req.params;

    const submissions = await prisma.contactSubmission.findMany({
      where: { email },
      orderBy: { createdAt: 'desc' },
    });

    if (submissions.length === 0) {
      return res.status(404).json(
        errorResponse('No submissions found for this email', 404)
      );
    }

    res.status(200).json(
      successResponse(submissions, 'Submissions retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

// Update submission status (ADMIN ONLY)
exports.updateSubmissionStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'reviewed', 'responded'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json(
        errorResponse('Invalid status', 400, {
          status: 'Status must be pending, reviewed, or responded',
        })
      );
    }

    const submission = await prisma.contactSubmission.update({
      where: { id: parseInt(id) },
      data: { status },
    });

    res.status(200).json(
      successResponse(submission, 'Submission status updated successfully')
    );
  } catch (error) {
    next(error);
  }
};

// Delete submission (ADMIN ONLY)
exports.deleteSubmission = async (req, res, next) => {
  try {
    const { id } = req.params;

    await prisma.contactSubmission.delete({
      where: { id: parseInt(id) },
    });

    res.status(200).json(
      successResponse(null, 'Submission deleted successfully')
    );
  } catch (error) {
    next(error);
  }
};

// Get statistics (ADMIN ONLY)
exports.getStatistics = async (req, res, next) => {
  try {
    const total = await prisma.contactSubmission.count();
    const pending = await prisma.contactSubmission.count({
      where: { status: 'pending' },
    });
    const reviewed = await prisma.contactSubmission.count({
      where: { status: 'reviewed' },
    });
    const responded = await prisma.contactSubmission.count({
      where: { status: 'responded' },
    });

    res.status(200).json(
      successResponse(
        {
          total,
          pending,
          reviewed,
          responded,
        },
        'Statistics retrieved successfully'
      )
    );
  } catch (error) {
    next(error);
  }
};
