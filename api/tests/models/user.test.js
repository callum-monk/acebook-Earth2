require("../mongodb_helper");
const User = require("../../models/user");
const bcrypt = require("bcrypt");

describe("User model", () => {
  beforeEach(async () => {
    await User.deleteMany({});
  });

  it("has an email address", () => {
    const user = new User({
      username: "blueRabbit",
      email: "someone@example.com",
      password: "Password1234",
    });
    expect(user.email).toEqual("someone@example.com");
  });

  it("has a password", () => {
    const user = new User({
      username: "blueRabbit",
      email: "someone@example.com",
      password: "Password1234",
    });
    expect(user.password).toEqual("Password1234");
  });

  it("can list all users", async () => {
    const users = await User.find();
    expect(users).toEqual([]);
  });

  it("can save a user", async () => {
    const user = new User({
      username: "blueRabbit",
      email: "someone@example.com",
      password: "Password1234",
    });

    await user.save();
    const users = await User.find();

    const isPasswordCorrect = await bcrypt.compare("Password1234", users[0].password);
    
    expect(users[0].email).toEqual("someone@example.com");
    expect(isPasswordCorrect).toBe(true);
  });
});
