const express = require("express");
const app = express();
const jwt = require("jsonwebtoken");
const { config } = require("./config/index");
const { authenticateUser } = require("./middleware/auth/index");

app.use(express.json());

let TID = 1;
let UID = 1;

const USERS = [];
const TODOS = [];

app.post("/sign-up", (req, res) => {
  const { username, email, password } = req.body ?? {};

  if (!username || !email || !password) {
    return res.status(400).send({
      status: 400,
      data: "All fields are required",
    });
  }

  const isUserExist = USERS?.find((user) => user.email === email);

  if (isUserExist) {
    return res.status(401).send({
      status: 401,
      data: "User already exist please sign in",
    });
  }

  USERS.push({
    uid: UID++,
    username,
    email,
    password,
  });

  return res.status(201).send({
    status: 201,
    data: USERS,
  });
});

app.post("/sign-in", (req, res) => {
  const { email, password } = req.body ?? {};

  if (!email || !password) {
    return res.status(400).send({
      status: 400,
      data: "All fields are required",
    });
  }

  const isUserExist = USERS?.find(
    (user) => user.email === email && user.password === password,
  );

  if (!isUserExist) {
    return res.status(401).send({
      status: 401,
      data: "User doesn't exist or wrong credential",
    });
  }

  const accessToken = jwt.sign({ id: isUserExist?.uid }, config.SALT, {
    expiresIn: "7d",
  });

  return res.status(200).send({
    status: 200,
    data: accessToken,
  });
});

app.post("/todos", authenticateUser, (req, res) => {
  const { id } = req ?? "";
  const { title, description, isCompleted = false } = req.body ?? "";

  if (!title) {
    return res.status(400).send({
      status: 400,
      data: "All fields are required",
    });
  }

  TODOS.push({
    tid: TID++,
    title,
    description,
    isCompleted,
    id,
  });

  res.status(201).send({
    status: 201,
    data: "Todo added successfully",
  });
});

app.get("/todos", authenticateUser, (req, res) => {
  const { id } = req ?? "";

  const filteredTodo = TODOS?.filter((todo) => todo?.id === id);

  return res.status(200).send({
    status: 200,
    data: filteredTodo,
  });
});

app.listen(config?.PORT, () => {
  console.log("Server is running on", config.PORT);
});
