export const validation = (schema) => {
  return async (req, res, next) => {
    try {
      const value = await schema.validateAsync(req.body);
      req.body = value;
      next();
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  };
};
