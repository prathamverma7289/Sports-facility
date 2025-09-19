function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  res.status(status).json({ ok: false, message: err.message || 'Internal Error' });
}

module.exports = { errorHandler };



