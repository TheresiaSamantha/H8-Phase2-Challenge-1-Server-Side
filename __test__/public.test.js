const {
  test,
  expect,
  describe,
  beforeAll,
  afterAll,
} = require("@jest/globals");
const app = require("../app");
const request = require("supertest");

const { sequelize } = require("../models");
const { queryInterface } = sequelize;

beforeAll(async () => {
  //seeding
  const seedCuisines = require("../data/cuisines.json").map((el) => {
    el.createdAt = new Date();
    el.updatedAt = new Date();
    return el;
  });
  await queryInterface.bulkInsert("Cuisines", seedCuisines);
});

afterAll(async () => {
  await queryInterface.bulkDelete("Cuisines", null, {
    restartIdentity: true,
    truncate: true,
  });
  await sequelize.close();
});

describe("Endpoint List pada publik side - Get /pub/cuisines", () => {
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

describe("Endpoint Get pub/cuisines/:id", () => {
  test("- 200 Berhasil mendapatkan satu data", async () => {
    // Kita seharusnya bener2 melakukan request
    const response = await request(app).get("/pub/cuisines/1");
    const hasil = {
      AuthorId: 1,
      CategoryId: 1,
      description: "Tahu goreng berisi sayuran segar dan rempah pilihan.",
      id: 1,
      imgUrl: "https://example.com/images/tahu_isi.jpg",
      name: "Tahu Isi",
      price: 12000,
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
