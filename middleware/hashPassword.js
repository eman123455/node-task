import bcrypt from "bcrypt";

export const hashPassword = (req, res, next) => {
  req.body.password = bcrypt.hashSync(req.body.password, 10);
  // console.log(req.body.password);
  next();
};
