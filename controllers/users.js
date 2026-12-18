const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const validator = require("validator");
const { HTTP_STATUS } = require("../utils/constants");
const { JWT_SECRET } = require("../utils/config");
const User = require("../models/user");

const createUser = (req, res) => {
  const { name, avatar, email, password } = req.body;

  if (
    typeof email !== "string" ||
    !validator.isEmail(email) ||
    typeof password !== "string" ||
    password.length === 0
  ) {
    return res.status(HTTP_STATUS.BAD_REQUEST).send({
      message: "Invalid email or password",
    });
  }

  return bcrypt
    .hash(password, 10)
    .then((hash) =>
      User.create({
        name,
        avatar,
        email,
        password: hash,
      })
    )
    .then((user) => {
      const userData = user.toObject();
      delete userData.password;

      return res.status(HTTP_STATUS.CREATED).send(userData);
    })
    .catch((err) => {
      console.error(err);

      if (err.code === 11000) {
        return res.status(HTTP_STATUS.CONFLICT).send({
          message: "A user with this email already exists",
        });
      }

      if (err.name === "ValidationError") {
        return res.status(HTTP_STATUS.BAD_REQUEST).send({
          message: "Invalid data",
        });
      }

      return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send({
        message: "Internal server error",
      });
    });
};

const login = (req, res) => {
  const { email, password } = req.body;

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email ||
    !password
  ) {
    return res.status(HTTP_STATUS.BAD_REQUEST).send({
      message: "Email and password are required",
    });
  }

  return User.findUserByCredentials(email, password)
    .then((user) => {
      const token = jwt.sign(
        { _id: user._id },
        JWT_SECRET,
        { expiresIn: "7d" }
      );

      return res.status(HTTP_STATUS.OK).send({ token });
    })
    .catch((err) => {
      if (err.message === "Incorrect email or password") {
        return res.status(HTTP_STATUS.UNAUTHORIZED).send({
          message: "Incorrect email or password",
        });
      }

      console.error(err);

      return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send({
        message: "Internal server error",
      });
    });
};

const getCurrentUser = (req, res) => User.findById(req.user._id)
    .orFail()
    .then((user) =>
      res.status(HTTP_STATUS.OK).send(user)
    )
    .catch((err) => {
      console.error(err);

      if (err.name === "DocumentNotFoundError") {
        return res.status(HTTP_STATUS.NOT_FOUND).send({
          message: "User not found",
        });
      }

      if (err.name === "CastError") {
        return res.status(HTTP_STATUS.BAD_REQUEST).send({
          message: "Invalid user ID",
        });
      }

      return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send({
        message: "Internal server error",
      });
    });

const updateCurrentUser = (req, res) => {
  const { name, avatar } = req.body;

  return User.findByIdAndUpdate(
    req.user._id,
    { name, avatar },
    {
      new: true,
      runValidators: true,
    }
  )
    .orFail()
    .then((user) =>
      res.status(HTTP_STATUS.OK).send(user)
    )
    .catch((err) => {
      console.error(err);

      if (err.name === "DocumentNotFoundError") {
        return res.status(HTTP_STATUS.NOT_FOUND).send({
          message: "User not found",
        });
      }

      if (
        err.name === "ValidationError" ||
        err.name === "CastError"
      ) {
        return res.status(HTTP_STATUS.BAD_REQUEST).send({
          message: "Invalid data",
        });
      }

      return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send({
        message: "Internal server error",
      });
    });
};

module.exports = {
  createUser,
  login,
  getCurrentUser,
  updateCurrentUser,
};


