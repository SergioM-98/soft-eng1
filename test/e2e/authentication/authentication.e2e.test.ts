import request from "supertest";
import { app } from "@app";
import { beforeAllE2e, afterAllE2e, TEST_USERS} from "@test/e2e/lifecycle";

describe("GET /auth (e2e)", () => {
  let token: string;

    beforeAll(async () => {
        await beforeAllE2e();
    });

    afterAll(async () => {
        await afterAllE2e();
    });



  it("get Token:", async () => {
    const user = TEST_USERS.operator;
    const res = await request(app)
      .post("/api/v1/auth")
      .send({ username: user.username, password: user.password });

    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
    token = res.body.token;
  } );

  it("get Token: invalid password, generate UnauthorizedError", async () => {
    const user = TEST_USERS.operator;
    const res = await request(app)
      .post("/api/v1/auth")
      .send({ username: user.username, password: "wrongpass" });

    expect(res.status).toBe(401);
    expect(res.body.message).toBe("Invalid password");
  });

    it("get Token: invalid username, generate UnauthorizedError", async () => {
        const res = await request(app)
        .post("/api/v1/auth")
        .send({ username: "invaliduser", password: "somepass" });
    
        expect(res.status).toBe(404);
        expect(res.body.message).toBe("User with username 'invaliduser' not found");
    });
});
  