require("dotenv").config({ quiet: true });
const express = require("express");
const cookieParser = require("cookie-parser");
const globalError = require("../backend/utils/globalError");

const { inilizeDb } = require("./utils/db");
const cors = require("cors");
const app = express();

const adminRouter = require("./router/adminRouter");
const sellerRouter = require("./router/sellerRouter");
const userRouter = require("./router/loginUserRouter");
const productRouter = require("./router/productRouter");
const categoryRouter = require("./router/dashboard/categoryRouter");

app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  }),
);
app.use(cookieParser());

app.use("/api", adminRouter);
app.use("/api", sellerRouter);
app.use("/api", userRouter);
app.use("/api", productRouter);
app.use("/api", categoryRouter);

app.use(globalError);

app.listen(3000, async () => {
  try {
    await inilizeDb();
    console.log("server is runing on 3000");
  } catch (err) {
    console.log(err.message);
  }
});
