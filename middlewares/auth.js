
const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../utils/config");
const { HTTP_STATUS } = require("../utils/constants");

const auth = (req, res, next) => {
  const { authorization } = req.headers;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return res.status(HTTP_STATUS.UNAUTHORIZED).send({
      message: "Authorization required",
    });
  }

  const token = authorization.replace("Bearer ", "");

  let payload;

  try {
    payload = jwt.verify(token, JWT_SECRET);
  } catch (err) {
    return res.status(HTTP_STATUS.UNAUTHORIZED).send({
      message: "Authorization required",
    });
  }

  if (!payload || !payload._id) {
    return res.status(HTTP_STATUS.UNAUTHORIZED).send({
      message: "Authorization required",
    });
  }

  req.user = payload;

  return next();
};

module.exports = auth;
