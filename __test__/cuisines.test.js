const {
  test,
  expect,
  describe,
  beforeAll,
  afterAll,
} = require("@jest/globals");
const app = require("../app");
const request = require("supertest");

const { signToken } = require("../helpers/jwt");
const { sequelize, User } = require("../models");
const { queryInterface } = sequelize;

let access_token_admin;
let access_token_staff;

beforeAll(async () => {
  //seeding
  const seedCuisines = require("../data/cuisines.json").map((el) => {
    el.createdAt = new Date();
    el.updatedAt = new Date();
    return el;
  });
  await queryInterface.bulkInsert("Cuisines", seedCuisines);

  //authentication
  const admin = await User.findOne({
    where: { email: "budi.santoso@example.com" },
  });

  const staff = await User.findOne({
    where: { email: "siti.rahma@example.com" },
  });
  console.log(admin, "<<< admin");
  access_token_admin = signToken({ id: admin.id });
  access_token_staff = signToken({ id: staff.id });
});

afterAll(async () => {
  await queryInterface.bulkDelete("Cuisines", null, {
    restartIdentity: true,
    truncate: true,
  });
  await sequelize.close();
});

describe("Endpoint Get /cuisines", () => {
  test("- 200 Berhasil mendapatkan semua data", async () => {
    const response = await request(app)
      .get("/cuisines")
      .set("Authorization", `Bearer ${access_token_admin}`);

    expect(response.status).toBe(200);

    const dataObject = typeof response.body === "object";
    expect(dataObject).toBeTruthy();

    expect(response.body).toHaveLength(20);
    expect(response.body[0]).toHaveProperty("id", expect.any(Number));
    expect(response.body[0]).toHaveProperty("name", expect.any(String));
  });
});

describe("Endpoint Get /cuisines/:id", () => {
  test("- 200 Berhasil mendapatkan satu data", async () => {
    const response = await request(app)
      .get("/cuisines/1")
      .set("Authorization", `Bearer ${access_token_admin}`);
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
