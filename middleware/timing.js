const timingMiddleware = (req, res, next) => {
  const start = Date.now();
  
  // Express 'finish' event is emitted when the response has been sent
  res.on('finish', () => {
    const duration = Date.now() - start;
    const message = `${req.method} ${req.originalUrl} - ${duration}ms`;
    
    if (duration > 1000) {
      console.warn(`🐌 SLOW REQUEST: ${message}`);
    } else {
      console.log(message);
    }
  });
  
  next();
};

module.exports = timingMiddleware;
