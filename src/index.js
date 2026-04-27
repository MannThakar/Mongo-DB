const express = require("express");
const app = express();
const jwt = require("jsonwebtoken");
const { config } = require("./config/index");
const { authenticateUser } = require("./middleware/auth/index");
const { connectDB } = require('./database/index')
const { userModel, todoModel } = require('./model/index');

app.use(express.json());

app.post("/sign-up", async (req, res) => {
  const { username, email, password } = req.body ?? {};

  if (!username || !email || !password) {
    return res.status(400).send({
      status: 400,
      data: "All fields are required",
    });
  }

  const isUserExist = await userModel.findOne({
    email
  })

  if (isUserExist) {
    return res.status(401).send({
      status: 401,
      data: "User already exist please sign in",
    });
  }


  const isCreated = await userModel.create({
    username,
    email,
    password,
  })


  if (!isCreated) {
    return res.status(500).send({
      status: 500,
      data: 'Something went wrong!!',
    });
  }

  return res.status(201).send({
    status: 201,
    data: 'User created successfully',
  });
});

app.post("/sign-in", async (req, res) => {
  const { email, password } = req.body ?? {};

  if (!email || !password) {
    return res.status(400).send({
      status: 400,
      data: "All fields are required",
    });
  }

  const isUserExist = await userModel.findOne({
    email,
    password
  })

  if (!isUserExist) {
    return res.status(401).send({
      status: 401,
      data: "User doesn't exist or wrong credential",
    });
  }

  const accessToken = jwt.sign({ id: isUserExist?._id }, config.SALT, {
    expiresIn: "7d",
  });

  if (!accessToken) {
    return res.status(500).send({
      status: 500,
      data: 'Something went wrong!!',
    });
  }

  return res.status(200).send({
    status: 200,
    data: accessToken,
  });
});

app.post("/todos", authenticateUser, async (req, res) => {
  const { id } = req ?? "";
  const { title, description, isCompleted = false } = req.body ?? "";

  if (!title) {
    return res.status(400).send({
      status: 400,
      data: "All fields are required",
    });
  }


  const isTodoCreated = await todoModel.create({
    title,
    description,
    isCompleted,
    uid: id
  })

  if (!isTodoCreated) {
    return res.status(500).send({
      status: 500,
      data: 'Something went wrong!!',
    });
  }

  res.status(201).send({
    status: 201,
    data: isTodoCreated,
  });
});

app.get("/todos", authenticateUser, async (req, res) => {
  const { id } = req ?? "";

  const todos = await todoModel?.find({
    uid: id
  })

  return res.status(200).send({
    status: 200,
    data: todos,
  });
});

app.listen(config?.PORT, () => {
  console.log("Server is running on", config.PORT);
  connectDB();
});
