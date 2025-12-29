require("dotenv").config();

const app = require("./app");
const connectDb = require("./config/db");
console.log("ACCESS_SECRET:", process.env.ACCESS_SECRET);
console.log("REFRESH_SECRET:", process.env.REFRESH_SECRET);

connectDb();

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Listening to the portal ${PORT}`);
});
