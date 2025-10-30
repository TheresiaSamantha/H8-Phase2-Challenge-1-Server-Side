const {
  test,
  expect,
  describe,
  beforeAll,
  afterAll,
} = require("@jest/globals");
const app = require("../app");
const request = require("supertest");

describe("Endpoint Post /cuisines", () => {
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

describe("Endpoint Post /cuisines/:id", () => {
  test("- 200 Berhasil mendapatkan satu data", async () => {
    // Kita seharusnya bener2 melakukan request
    const response = await request(app).get("/pub/cuisines/1");
    const hasil = {
      AuthorId: 1,
      CategoryId: 1,
      createdAt: "2025-10-30T04:02:52.663Z",
      description: "Tahu goreng berisi sayuran segar dan rempah pilihan.",
      id: 1,
      imgUrl: "https://example.com/images/tahu_isi.jpg",
      name: "Tahu Isi",
      price: 12000,
      updatedAt: "2025-10-30T04:02:52.663Z",
    };

    expect(response.status).toBe(200);

    expect(response.body).toMatchObject(hasil);
    expect(response.body).toHaveProperty("id", 1);
  });
  test("- 404 Data tidak ditemukkan", async () => {
    // Kita seharusnya bener2 melakukan request
    const response = await request(app).get("/pub/cuisines/100");

    expect(response.status).toBe(404);

    expect(response.body).toHaveProperty("message", "Cuisine not found");
  });
});
