const {
  test,
  expect,
  describe,
  beforeAll,
  afterAll,
} = require("@jest/globals");
const app = require("../app");
const request = require("supertest");

describe("Endpoint List pada publik side - Post /pub/cuisines", () => {
  test("- 200 Berhasil mendapatkan semua data", async () => {
    const response = await request(app).get("/pub/cuisines");

    expect(response.status).toBe(200);

    expect(response.body.data).toHaveLength(5);
    expect(response.body).toHaveProperty("totalPages", expect.any(Number));
    expect(response.body.data[0]).toHaveProperty("name", expect.any(String));
  });
  test("- 200 Berhasil mendapatkan data di filter", async () => {
    const response = await request(app).get("/pub/cuisines?filter=5");

    expect(response.status).toBe(200);

    expect(response.body.data).toHaveLength(2);
    expect(response.body).toHaveProperty("totalPages", expect.any(Number));
    expect(response.body.data[0]).toHaveProperty("CategoryId", 5);
  });
  test("- 200 Berhasil mendapatkan data pages", async () => {
    const response = await request(app).get(
      "/pub/cuisines?page[size]=5&page[number]=2"
    );

    expect(response.status).toBe(200);

    expect(response.body.data).toHaveLength(5);
    expect(response.body).toHaveProperty("totalPages", expect.any(Number));
    expect(response.body).toHaveProperty("currentPage", 2);
    expect(response.body.data[0]).toHaveProperty("name", expect.any(String));
  });
});
