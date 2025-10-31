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
let access_token_staff2;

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
  const staff2 = await User.findOne({
    where: { email: "andi.pratama@example.com" },
  });
  console.log(admin, "<<< admin");
  access_token_admin = signToken({ id: admin.id });
  access_token_staff = signToken({ id: staff.id });
  access_token_staff2 = signToken({ id: staff2.id });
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
    const response = await request(app)
      .get("/pub/cuisines/100")
      .set("Authorization", `Bearer ${access_token_admin}`);

    expect(response.status).toBe(404);

    expect(response.body).toHaveProperty("message", "Cuisine not found");
  });
});

describe("Endpoint Post /cuisines", () => {
  test("- 201 Berhasil membuat entitas utama", async () => {
    const staff = await User.findOne({
      where: { email: "siti.rahma@example.com" },
    });

    const input = {
      name: "Nasi Goreng Spesial",
      description:
        "Nasi goreng dengan ayam, telur, dan udang pilihan yang dimasak dengan bumbu rempah khas Indonesia.",
      price: 28000,
      imgUrl: "https://example.com/images/nasi_goreng_spesial.jpg",
      CategoryId: 2,
      AuthorId: staff.id,
    };

    const response = await request(app)
      .post("/cuisines")
      .send(input)
      .set("Authorization", `Bearer ${access_token_staff}`);

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty("message", "Cuisine created");
  });
  test("- 401 Gagal menjalankan fitur karena belum login", async () => {
    const input = {
      name: "Nasi Goreng Spesial",
      description:
        "Nasi goreng dengan ayam, telur, dan udang pilihan yang dimasak dengan bumbu rempah khas Indonesia.",
      price: 28000,
      imgUrl: "https://example.com/images/nasi_goreng_spesial.jpg",
      CategoryId: 2,
      AuthorId: 3,
    };

    const response = await request(app).post("/cuisines").send(input);

    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty("message", "Invalid token");
  });
  test("- 400 Gagal ketika request body tidak sesuai (validation required)", async () => {
    const input = {
      description:
        "Nasi goreng dengan ayam, telur, dan udang pilihan yang dimasak dengan bumbu rempah khas Indonesia.",
      price: 28000,
      imgUrl: "https://example.com/images/nasi_goreng_spesial.jpg",
      CategoryId: 2,
      AuthorId: 3,
    };

    const response = await request(app)
      .post("/cuisines")
      .send(input)
      .set("Authorization", `Bearer ${access_token_staff}`);

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty("message", ["Name is required!"]);
  });
});

describe("Endpoint Put /cuisines/:id", () => {
  test("- 200 Berhasil update entitas utama", async () => {
    const input = {
      name: "Nasi Goreng Spesial diubah",
      description: "Ini telah diubah",
    };
    const response = await request(app)
      .put("/cuisines/16")
      .send(input)
      .set("Authorization", `Bearer ${access_token_staff}`);

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("message", "Cuisine Update");
  });

  test("- 401 Gagal menjalankan fitur karena belum login", async () => {
    const input = {
      name: "Nasi Goreng Spesial diubah",
      description: "Ini telah diubah",
    };
    const response = await request(app).put("/cuisines/16").send(input);

    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty("message", "Invalid token");
  });
  test("- 401 Gagal karena token yang diberikan tidak valid", async () => {
    const input = {
      name: "Nasi Goreng Spesial diubah",
      description: "Ini telah diubah",
    };
    const response = await request(app)
      .put("/cuisines/16")
      .send(input)
      .set("Authorization", `Bearer ${access_token_staff.slice(1)}`);

    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty("message", "Invalid token");
  });
  test("- 404 Gagal karena id entity yang dikirim tidak terdapat di database", async () => {
    const input = {
      name: "Nasi Goreng Spesial diubah",
      description: "Ini telah diubah",
    };
    const response = await request(app)
      .put("/cuisines/160")
      .send(input)
      .set("Authorization", `Bearer ${access_token_staff}`);

    expect(response.status).toBe(404);
    expect(response.body).toHaveProperty("message", "Data not found");
  });
  test("- 403 Gagal menjalankan fitur ketika Staff mengolah data entity yang bukan miliknya", async () => {
    const input = {
      name: "Nasi Goreng Spesial diubah",
      description: "Ini telah diubah",
    };
    const response = await request(app)
      .put("/cuisines/16")
      .send(input)
      .set("Authorization", `Bearer ${access_token_staff2}`);

    expect(response.status).toBe(403);
    expect(response.body).toHaveProperty(
      "message",
      "Bukan pengguna yang bisa akses"
    );
  });
  test("- 400 Gagal ketika request body yang diberikan tidak sesuai", async () => {
    const input = {
      name: "",
      description: "Ini telah diubah",
    };
    const response = await request(app)
      .put("/cuisines/16")
      .send(input)
      .set("Authorization", `Bearer ${access_token_staff}`);

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty("message", ["Name is required!"]);
  });
});

describe("Endpoint Delete /cuisines/:id", () => {
  test("- 200 Berhasil menghapus entitas utama", async () => {
    const response = await request(app)
      .delete("/cuisines/21")
      .set("Authorization", `Bearer ${access_token_staff}`);

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("message", "Cuisine deleted");
  });
  test("- 401 Gagal menjalankan fitur karena belum login", async () => {
    const response = await request(app).delete("/cuisines/16");

    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty("message", "Invalid token");
  });
  test("- 401 Gagal karena token yang diberikan tidak valid", async () => {
    const response = await request(app)
      .delete("/cuisines/16")
      .set("Authorization", `Bearer ${access_token_staff.slice(1)}`);

    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty("message", "Invalid token");
  });
  test("- 404 Gagal karena id entity yang dikirim tidak terdapat di database", async () => {
    const response = await request(app)
      .delete("/cuisines/160")
      .set("Authorization", `Bearer ${access_token_staff}`);

    expect(response.status).toBe(404);
    expect(response.body).toHaveProperty("message", "Data not found");
  });
  test("- 403 Gagal menjalankan fitur ketika Staff mengolah data entity yang bukan miliknya", async () => {
    const response = await request(app)
      .delete("/cuisines/16")
      .set("Authorization", `Bearer ${access_token_staff2}`);

    expect(response.status).toBe(403);
    expect(response.body).toHaveProperty(
      "message",
      "Bukan pengguna yang bisa akses"
    );
  });
});
