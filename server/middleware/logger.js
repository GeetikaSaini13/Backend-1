// Logs HTTP method, URL, and timestamp for every request
export const logger = (req, res, next) => {
  const currentTime = new Date().toLocaleString();
  console.log(`[${currentTime}] ${req.method} ${req.originalUrl}`);
  next();
};
