require("dotenv").config();

const app = require("./app");
const connectDb = require("./config/db");

connectDb();

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Listening to the portal ${PORT}`);
});
