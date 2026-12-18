

const { HTTP_STATUS } = require("../utils/constants");
const ClothingItem = require("../models/clothingItem");

const handleError = (err, res) => {
  console.error(err);

  if (err.name === "DocumentNotFoundError") {
    return res.status(HTTP_STATUS.NOT_FOUND).send({
      message: "Clothing item not found",
    });
  }

  if (err.name === "CastError" || err.name === "ValidationError") {
    return res.status(HTTP_STATUS.BAD_REQUEST).send({
      message: "Invalid clothing item data or ID",
    });
  }

  return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send({
    message: "Internal server error",
  });
};

const createItem = (req, res) => {
  const { name, weather, imageUrl } = req.body;
  const owner = req.user._id;

  ClothingItem.create({
    name,
    weather,
    imageUrl,
    owner,
  })
    .then((item) => {
      res.status(HTTP_STATUS.CREATED).send({ data: item });
    })
    .catch((err) => handleError(err, res));
};

const getItems = (req, res) => {
  ClothingItem.find({})
    .then((items) => {
      res.status(HTTP_STATUS.OK).send(items);
    })
    .catch((err) => handleError(err, res));
};

const deleteItem = (req, res) => {
  const { itemId } = req.params;

  ClothingItem.findById(itemId)
    .orFail()
    .then((item) => {
      if (item.owner.toString() !== req.user._id.toString()) {
        return res.status(HTTP_STATUS.FORBIDDEN).send({
          message: "You do not have permission to delete this item",
        });
      }

      return ClothingItem.findByIdAndDelete(itemId)
        .orFail()
        .then((deletedItem) => res.status(HTTP_STATUS.OK).send({
            data: deletedItem,
          }));
    })
    .catch((err) => handleError(err, res));
};

const likeItem = (req, res) => {
  const { itemId } = req.params;

  ClothingItem.findByIdAndUpdate(
    itemId,
    { $addToSet: { likes: req.user._id } },
    { new: true, runValidators: true }
  )
    .orFail()
    .then((item) => {
      res.status(HTTP_STATUS.OK).send({ data: item });
    })
    .catch((err) => handleError(err, res));
};

const dislikeItem = (req, res) => {
  const { itemId } = req.params;

  ClothingItem.findByIdAndUpdate(
    itemId,
    { $pull: { likes: req.user._id } },
    { new: true, runValidators: true }
  )
    .orFail()
    .then((item) => {
      res.status(HTTP_STATUS.OK).send({ data: item });
    })
    .catch((err) => handleError(err, res));
};

module.exports = {
  createItem,
  getItems,
  deleteItem,
  likeItem,
  dislikeItem,
};

