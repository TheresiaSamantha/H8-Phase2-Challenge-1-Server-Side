const {
  test,
  expect,
  describe,
  beforeAll,
  afterAll,
} = require("@jest/globals");
const app = require("../app");
const request = require("supertest");

//login
describe("Endpoint Melakukan login - Post /login", () => {
  test("- 200 Berhasil Login dan terbentuk token", async () => {
    const input = {
      email: "siti.rahma@example.com",
      password: "siti123",
    };
    const response = await request(app).post("/login").send(input);
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("access_token", expect.any(String));
  });
  test("- 400 dengan message: email is required", async () => {
    const input = {
      password: "siti123",
    };
    const response = await request(app).post("/login").send(input);
    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty("message", "email is required");
  });
  test("- 400 dengan message: password is required", async () => {
    const input = {
      email: "siti.rahma@example.com",
    };
    const response = await request(app).post("/login").send(input);
    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty("message", "password is required");
  });
  test("- Check valid email - 401 dengan message: Invalid email/password", async () => {
    const input = {
      email: "siti",
      password: "siti123",
    };
    const response = await request(app).post("/login").send(input);
    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty("message", "Invalid email/password");
  });
  test("- Check valid password - 401 dengan message: Invalid email/password", async () => {
    const input = {
      email: "siti.rahma@example.com",
      password: "siti",
    };
    const response = await request(app).post("/login").send(input);
    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty("message", "Invalid email/password");
  });
});
