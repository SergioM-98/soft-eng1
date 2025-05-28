import request from "supertest";
import { app } from "@app";
import { generateToken } from "@services/authService";
import { beforeAllE2e, afterAllE2e, TEST_USERS } from "@test/e2e/lifecycle";

describe("GET /users (e2e)", () => {
  let token: string;

  beforeAll(async () => {
    await beforeAllE2e();
    token = generateToken(TEST_USERS.admin);
  });

  afterAll(async () => {
    await afterAllE2e();
  });

  it("get all users", async () => {
    const res = await request(app)
      .get("/api/v1/users")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(3);

    const usernames = res.body.map((u: any) => u.username).sort();
    const types = res.body.map((u: any) => u.type).sort();

    expect(usernames).toEqual(["admin", "operator", "viewer"]);
    expect(types).toEqual(["admin", "operator", "viewer"]);
  });

  it("get all users as a non-admin, generate forbidden", async () => {
    const userToken = generateToken(TEST_USERS.viewer);
    const res = await request(app)
      .get("/api/v1/users")
      .set("Authorization", `Bearer ${userToken}`);
    expect(res.status).toBe(403);
    expect(res.body.message).toBe("Forbidden: Insufficient rights");
  }
  );

  it("get all users with invalid token, generate unauthorized", async () => {
    const res = await request(app)
      .get("/api/v1/users")
      .set("Authorization",
        "Bearer invalid token"
      );

    expect(res.status).toBe(401);
    expect(res.body.message).toBe("Unauthorized: Invalid token format");
  }
  );

  it("create user", async () => {
    const newUser = {
      username: "newuser",
      password: "newpass",
      type: "viewer"
    };
    const res = await request(app)
      .post("/api/v1/users")
      .set("Authorization", `Bearer ${token}`)
      .send(newUser);
    expect(res.status).toBe(201);
    expect(res.body).toEqual({});
    const getRes = await request(app)
      .get(`/api/v1/users/${newUser.username}`)
      .set("Authorization", `Bearer ${token}`);
    expect(getRes.status).toBe(200);
    expect(getRes.body.username).toBe(newUser.username);
    expect(getRes.body.type).toBe(newUser.type);
    expect(getRes.body).not.toHaveProperty("password");
  });

  it("create user with existing username, generate conflict", async () => {
    const newUser = {
      username: "newuser",
      password: "newpass",
      type: "viewer"
    };
    const res = await request(app)
      .post("/api/v1/users")
      .set("Authorization", `Bearer ${token}`)
      .send(newUser);
    expect(res.status).toBe(409);
    expect(res.body.message).toBe("User with username 'newuser' already exists");
  });

  it("get user by username", async () => {
    const res = await request(app)
      .get("/api/v1/users/newuser")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.username).toBe("newuser");
    expect(res.body.type).toBe("viewer");
    expect(res.body).not.toHaveProperty("password");
  });

  it("get user by non-existing username, generate not found", async () => {
    const res = await request(app)
      .get("/api/v1/users/nonexistinguser")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(404);
    expect(res.body.message).toBe("User with username 'nonexistinguser' not found");
  });
  it("delete user", async () => {
    const res = await request(app)
      .delete("/api/v1/users/newuser")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(204);

    const getRes = await request(app)
      .get("/api/v1/users/newuser")
      .set("Authorization", `Bearer ${token}`);
    expect(getRes.status).toBe(404);
    expect(getRes.body.message).toBe("User with username 'newuser' not found");
  });

  it("delete non-existing user, generate not found", async () => {
    const res = await request(app)
      .delete("/api/v1/users/nonexistinguser")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(404);
    expect(res.body.message).toBe("User with username 'nonexistinguser' not found");
  });
});
