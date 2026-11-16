const sendResponse = (
  res,
  {
    statusCode = 200,
    success = true,
    message,
    limit = null,
    offset = null,
    data = null,
    total = null,
  }
) => {
  return res.status(statusCode).json({
    success,
    message,
    limit,
    offset,
    data,
    total,
  });
};

const sendListResponse = (res, { message, data, statusCode = 200 }) => {
  return sendResponse(res, {
    statusCode,
    message,
    data,
    total: Array.isArray(data) ? data.length : 0,
  });
};

const sendItemResponse = (res, { message, data, statusCode = 200 }) => {
  return sendResponse(res, {
    statusCode,
    message,
    data,
    total: data === null || data === undefined ? 0 : 1,
  });
};

module.exports = {
  sendResponse,
  sendListResponse,
  sendItemResponse,
};
