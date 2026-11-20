
const express = require("express");
const mongoose = require("mongoose");
const routes = require("./routes");

const { PORT = 3001 } = process.env;
const app = express();

mongoose
  .connect("mongodb://127.0.0.1:27017/wtwr_db")
  .then(() => {
    console.log("Connected to DB");
  })
  .catch(console.error);

app.use(express.json());


app.use((req, res, next) => {
  req.user = {
    _id: "6aed468942ad860b0c327423",
  };
  next();
});

// Mount routes
app.use("/", routes);

app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
  console.log("This is working");
});


