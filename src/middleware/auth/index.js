const jwt = require("jsonwebtoken");
const { config } = require("../../config/index");

const authenticateUser = (req, res, next) => {
  try {
    const accessToken = req?.headers?.authorization?.split(" ")?.[1] ?? "";
    if (!accessToken) {
      return res.status(403).send({
        status: 403,
        data: "Invalid token or token is missing",
      });
    }
    const decode = jwt.verify(accessToken, config.SALT);
    req.id = decode.id;
    next();
  } catch (err) {
    return res.status(500).send({
      status: 500,
      data: "Something went wrong please try again later",
    });
  }
};

module.exports = { authenticateUser };
