const successResponse = (data, message = 'Success', statusCode = 200) => {
  return {
    success: true,
    statusCode,
    message,
    data,
  };
};

const errorResponse = (message = 'Error', statusCode = 400, errors = null) => {
  return {
    success: false,
    statusCode,
    message,
    errors,
  };
};

module.exports = {
  successResponse,
  errorResponse,
};
