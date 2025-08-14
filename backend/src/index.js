require("dotenv").config();
const app = require("./app");
const connectDB = require("./db");
const port = process.env.PORT;
connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server is running on port:${port}`);
    });
  })
  .catch((error) => {
    console.log("Datbase connection error", error.message);
  });
