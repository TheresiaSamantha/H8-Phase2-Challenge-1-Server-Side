const {
  test,
  expect,
  describe,
  beforeAll,
  afterAll,
} = require("@jest/globals");
const app = require("../app");
const request = require("supertest");

describe("Endpoint Post /pub/cuisines", () => {
  test("- 200 Berhasil mendapatkan semua data", async () => {
    // Kita seharusnya bener2 melakukan request
    const response = await request(app).get("/pub/cuisines");

    expect(response.status).toBe(200);

    const dataArray = Array.isArray(response.body);
    expect(dataArray).toBeTruthy();

    expect(response.body).toHaveLength(20);
    expect(response.body[0]).toHaveProperty("id", expect.any(Number));
    expect(response.body[0]).toHaveProperty("name", expect.any(String));
  });
});
