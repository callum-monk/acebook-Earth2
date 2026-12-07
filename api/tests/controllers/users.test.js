const request = require("supertest");

const app = require("../../app");
const User = require("../../models/user");

require("../mongodb_helper");

describe("/users", () => {
  beforeEach(async () => {
    await User.deleteMany({});
  });

  describe("POST, when email and password are provided", () => {
    test("the response code is 201", async () => {
      const response = await request(app)
        .post("/users")
        .send({ username: "blueRabbit", email: "poppy@email.com", password: "Password1234" });

      expect(response.statusCode).toBe(201);
    });

    test("a user is created", async () => {
      await request(app)
        .post("/users")
        .send({ username: "blueRabbit", email: "scarconstt@email.com", password: "Password1234" });

      const users = await User.find();
      const newUser = users[users.length - 1];
      expect(newUser.email).toEqual("scarconstt@email.com");
    });
  });

  describe("POST, when password is missing", () => {
    test("response code is 400", async () => {
      const response = await request(app)
        .post("/users")
        .send({ email: "skye@email.com" });

      expect(response.statusCode).toBe(400);
    });

    test("does not create a user", async () => {
      await request(app).post("/users").send({ email: "skye@email.com" });

      const users = await User.find();
      expect(users.length).toEqual(0);
    });
  });

  describe("POST, when email is missing", () => {
    test("response code is 400", async () => {
      const response = await request(app)
        .post("/users")
        .send({ password: "Password1234" });

      expect(response.statusCode).toBe(400);
    });

    test("does not create a user", async () => {
      await request(app).post("/users").send({ password: "Password1234" });

      const users = await User.find();
      expect(users.length).toEqual(0);
    });
  });
});


// Added test: When invalid pw entered, response code is 400 + user is not created

describe("POST, when password has invalid validation", () => {
    test("response code is 400", async () => {
      const response = await request(app)
        .post("/users")
        .send({ email: "poppy@email.com", password: "password1234" });

      expect(response.statusCode).toBe(400);
    });
    test("does not create a user", async () => {
      await request(app).post("/users").send({ email: "skye@email.com", password: "password1234" });

      const users = await User.find();
      expect(users.length).toEqual(0);
    });
  });

  // Added test: When too short valid pw entered, response code is 400 + user is not created

describe("POST, when password has invalid validation too short", () => {
    test("response code is 400", async () => {
      const response = await request(app)
        .post("/users")
        .send({ email: "poppy@email.com", password: "Passwo9" });

      expect(response.statusCode).toBe(400);
    });
    test("does not create a user", async () => {
      await request(app).post("/users").send({ email: "skye@email.com", password: "Passwo9" });

      const users = await User.find();
      expect(users.length).toEqual(0);
    });
  });

// Add test: When invalid email given, response code is 400 + user is not created

describe("POST, when email has invalid validation", () => {
  test("response code is 400", async () => {
    const response = await request(app)
      .post("/users")
      .send({ email: "poppyemail.com", password: "Password1234" });

    expect(response.statusCode).toBe(400);
  });

  test("does not create a user", async () => {
    await request(app).post("/users").send({ email: "poppyemail.com",  password: "Password1234" });

    const users = await User.find();
    expect(users.length).toEqual(0);
  });
});

// Add test: When duplicate email given, response code is 409 + user is not created
describe("POST, when duplicate emails are set", () => {
  test("response code is 409", async () => {
    await request(app)
      .post("/users")
      .send({ username: "blueRabbit", email: "poppy@email.com", password: "Password1234" });
    const response = await request(app)
      .post("/users")
      .send({ username: "blueRabbit", email: "poppy@email.com", password: "Password1234" });

    expect(response.statusCode).toBe(409);
  });

  test("does not create a user", async () => {
    await request(app).post("/users").send({ username: "blueRabbit", email: "poppy@email.com",  password: "Password1234" });
    await request(app).post("/users").send({ username: "blueRabbit", email: "poppy@email.com",  password: "Password1234" });
    const users = await User.find();
    expect(users.length).toEqual(1);
  });
});
