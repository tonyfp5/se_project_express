const router = require("express").Router();
const clothingItemRouter = require("./clothingItem");
const userRouter = require("./users");
const { login, createUser } = require("../controllers/users");
const { HTTP_STATUS } = require("../utils/constants");
const auth = require("../middlewares/auth");

router.post("/signin", login);
router.post("/signup", createUser);

router.use("/items", clothingItemRouter);
router.use("/users", auth, userRouter);

router.use((req, res) => {
  res.status(HTTP_STATUS.NOT_FOUND).send({
    message: "Route not found",
  });
});

module.exports = router;

