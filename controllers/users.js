
const { HTTP_STATUS } = require("../utils/constants");
const User = require("../models/user");

const getUsers = (req, res) => {
  User.find({})
    .then((users) => res.status(HTTP_STATUS.OK).send(users))
    .catch((err) => {
      console.error(err);

      return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send({
        message: "Internal server error",
      });
    });
};

const createUser = (req, res) => {
  const { name, avatar } = req.body;

  User.create({ name, avatar })
    .then((user) =>
      res.status(HTTP_STATUS.CREATED).send(user)
    )
    .catch((err) => {
      console.error(err);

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

const getUser = (req, res) => {
  const { userId } = req.params;

  User.findById(userId)
    .orFail()
    .then((user) => {
      res.status(HTTP_STATUS.OK).send(user);
    })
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
};

module.exports = {
  getUsers,
  createUser,
  getUser,
};

