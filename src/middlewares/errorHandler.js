const errorHandler = (err, req, res, next) => {
  let status = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  let message = err.message || 'Server error';

  // wrong id format
  if (err.name === 'CastError') {
    status = 400;
    message = 'Invalid value for ' + err.path;
  }

  // mongoose validation
  if (err.name === 'ValidationError') {
    status = 400;
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(', ');
  }

  // duplicate key (email)
  if (err.code === 11000) {
    status = 400;
    message = Object.keys(err.keyValue).join(', ') + ' already exists';
  }

  // jwt problems
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    status = 401;
    message = 'Not authorized, invalid or expired token';
  }

  // bad json body
  if (err.type === 'entity.parse.failed') {
    status = 400;
    message = 'Invalid JSON body';
  }

  res.status(status).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
};

module.exports = errorHandler;
