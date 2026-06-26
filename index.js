import express from "express";
import bodyParser from "body-parser";
import mongoose from "mongoose";

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,OPTIONS,DELETE");
  next();
});

app.use((req, res, next) => {
  if (req.path !== "/" && !req.path.endsWith("/")) {
    res.redirect(301, req.path + "/");
    return;
  }
  next();
});

app.get("/login/", (req, res) => {
  res.type("text/plain").send("ayham");
});

app.post("/insert/", async (req, res) => {
  try {
    const { login, password, URL } = req.body;

    const connection = await mongoose.createConnection(URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    const User = connection.model(
      "User",
      new mongoose.Schema({
        login: String,
        password: String
      }),
      "users"
    );

    await User.create({ login, password });

    await connection.close();

    res.type("text/plain").send("OK");
  } catch (e) {
    res.status(500).type("text/plain").send("ERROR");
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT);