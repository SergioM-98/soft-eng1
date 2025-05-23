import request from "supertest";
import { app } from "@app";
import { generateToken } from "@services/authService";
import { beforeAllE2e, afterAllE2e, TEST_USERS, TEST_GATEWAYS } from "@test/e2e/lifecycle";
import { Code } from "typeorm";

describe("Gateways E2E Test", () => {
 
  let token1: string;
  let token2: string;
  let token3: string;

  beforeAll(async () => {
    await beforeAllE2e();
    token1 = generateToken(TEST_USERS.admin);
    token2 = generateToken(TEST_USERS.operator);
    token3 = generateToken(TEST_USERS.viewer);
    });

    afterAll(async () => {
        await afterAllE2e();
    });

    it("get all gateways of a network", async () => {

        const res = await request(app)
            .get("/api/v1/networks/network1/gateways")
            .set("Authorization", `Bearer ${token1}`);
            
            

        expect(res.status).toBe(200);
        expect(res.body.length).toBe(3);

        const macAddresses = res.body.map((g: any) => g.macAddress).sort();
        const names = res.body.map((g: any) => g.name).sort();
        const descriptions = res.body.map((g: any) => g.description).sort();

        expect(macAddresses).toEqual(["00:00:00:00:00:04", "00:00:00:00:00:05", "00:00:00:00:00:06"]);
        expect(names).toEqual(["Gateway 1", "Gateway 2", "Gateway 3"]);
        expect(descriptions).toEqual(["Description 1", "Description 2", "Description 3"]);
    });

        it("get all gateways, 404 error, network not found", async () => {
            const res = await request(app)
                .get("/api/v1/networks/network7/gateways")
                .set("Authorization", `Bearer ${token1}`);
                
                

            expect(res.status).toBe(404);
            expect(res.body.code).toBe(404);
            expect(res.body.name).toBe("NotFoundError");
            expect(res.body.message).toBe("Entity not found");
        });

        it("create a gateway", async () => {
            const newGateway = {
                macAddress: "00:00:00:00:00:07",
                name: "Gateway 4",
                description: "Description 4"
            };

            const res = await request(app)
                .post("/api/v1/networks/network1/gateways")
                .set("Authorization", `Bearer ${token1}`)
                .send(newGateway);

            expect(res.status).toBe(201);
        });

        it("create a gateway, 400 error, invalid Input Body", async () => {
            const newGateway = {
                macAddress: "",
                name: undefined,
                description: null
            };

            const res = await request(app)
                .post("/api/v1/networks/network1/gateways")
                .set("Authorization", `Bearer ${token1}`)
                .send(newGateway);

            expect(res.status).toBe(400);
            expect(res.body.code).toBe(400);
            expect(res.body.name).toBe("BadRequest");
            expect(res.body.message).toBe("'/body/name' must have required property 'macAddress','/body/name' must have required property 'name', '/body/description' must have required property 'description'");
        });
        
        it("create a gateway, 403 error, Viewer not authorized", async () => {
            const newGateway = {
                macAddress: "00:00:00:00:00:08",
                name: "Gateway 5",
                description: "Description 5"
            };

            const res = await request(app)
                .post("/api/v1/networks/network1/gateways")
                .set("Authorization", `Bearer ${token3}`)
                .send(newGateway);

            expect(res.status).toBe(403);
            expect(res.body.code).toBe(403);
            expect(res.body.name).toBe("InsufficientRightsError");
            expect(res.body.message).toBe("Forbidden: Insufficient rights");
        });

        it("create a gateway, 404 error, network not found", async () => {
            const newGateway = {
                macAddress: "00:00:00:00:00:09",
                name: "Gateway 6",
                description: "Description 6"
            };

            const res = await request(app)
                .post("/api/v1/networks/network7/gateways")
                .set("Authorization", `Bearer ${token1}`)
                .send(newGateway);

            expect(res.status).toBe(404);
            expect(res.body.code).toBe(404);
            expect(res.body.name).toBe("NotFoundError");
            expect(res.body.message).toBe("Entity not found");
        });

        it("create a gateway, 409 error, gateway already exists", async () => {
            const newGateway = {
                macAddress: "00:00:00:00:00:04",
                name: "Gateway 7", 
                description: "Description 7"
            };

            const res = await request(app)
                .post("/api/v1/networks/network1/gateways")
                .set("Authorization", `Bearer ${token1}`)
                .send(newGateway);

            expect(res.status).toBe(409);
            expect(res.body.code).toBe(409);
            expect(res.body.name).toBe("ConflictError");
            expect(res.body.message).toBe("Gateway with MAC address '00:00:00:00:00:04' already exists");
        });

        it("get a gateway by MAC address", async () => {
            const res = await request(app)
                .get("/api/v1/networks/network1/gateways/00:00:00:00:00:04")
                .set("Authorization", `Bearer ${token1}`);

            

            const sensors = res.body.sensors.map((s: any) => s.macAddress).sort();

   
            expect(sensors).toEqual(["00:00:00:00:00:01", "00:00:00:00:00:02"]);
            expect(res.status).toBe(200);
            expect(res.body.macAddress).toBe("00:00:00:00:00:04");
            expect(res.body.name).toBe("Gateway 1");
            expect(res.body.description).toBe("Description 1");
            expect(res.body.sensors).toStrictEqual([{    
                macAddress: "00:00:00:00:00:01",
                name: "Sensor 1",
                description: "Description 1",
                variable: "variable1",
                unit: "unit1"},{
                macAddress: "00:00:00:00:00:02",
                name: "Sensor 2",
                description: "Description 2",
                variable: "variable2",
                unit: "unit2"}]);
        });

        it("get a gateway by MAC address, created by test", async () => {
            const res = await request(app)
                .get("/api/v1/networks/network1/gateways/00:00:00:00:00:07")
                .set("Authorization", `Bearer ${token2}`);
            expect(res.status).toBe(200);
            expect(res.body.macAddress).toBe("00:00:00:00:00:07");
            expect(res.body.name).toBe("Gateway 4");
            expect(res.body.description).toBe("Description 4");
            expect(res.body.sensors).toBeUndefined();
        });

        it("get a gateway by MAC address, 404 error, network not found", async () => {
            const res = await request(app)
                .get("/api/v1/networks/network7/gateways/00:00:00:00:00:04")
                .set("Authorization", `Bearer ${token3}`);

            expect(res.status).toBe(404);
            expect(res.body.code).toBe(404);
            expect(res.body.name).toBe("NotFoundError");
            expect(res.body.message).toBe("Entity not found");

        });

        it("get a gateway by MAC address, 404 error, gateway not found", async () => {
            const res = await request(app)
                .get("/api/v1/networks/network1/gateways/00:00:00:00:00:08")
                .set("Authorization", `Bearer ${token1}`);

            expect(res.status).toBe(404);
            expect(res.body.code).toBe(404);
            expect(res.body.name).toBe("NotFoundError");
            expect(res.body.message).toBe("Gateway with MAC address '00:00:00:00:00:08' not found");
        });

        it("update a gateway", async () => {
            const updatedGateway = {
                macAddress: "00:00:00:00:00:08",
                name: "Updated Gateway 4",
                description: "Updated Description 4"
            };

            const res = await request(app)
                .patch("/api/v1/networks/network1/gateways/00:00:00:00:00:04")
                .set("Authorization", `Bearer ${token1}`)
                .send(updatedGateway);

            expect(res.status).toBe(204);
        });

        it("update a gateway, 400 error, invalid Input Body", async () => {
            const updatedGateway = {
                macAddress: "",
                name: undefined,
                description: null
            };

            const res = await request(app)
                .patch("/api/v1/networks/network1/gateways/00:00:00:00:00:08")
                .set("Authorization", `Bearer ${token1}`)
                .send(updatedGateway);

            
            expect(res.status).toBe(400);
            expect(res.body.code).toBe(400);
            expect(res.body.name).toBe("BadRequest");
            expect(res.body.message).toBe("'/body/name' must have required property 'macAddress','/body/name' must have required property 'name', '/body/description' must have required property 'description'");
        });

        it("update a gateway, 403 error, Viewer not authorized", async () => {
            const updatedGateway = {
                macAddress: "00:00:00:00:00:09",
                name: "Updated Gateway 5",
                description: "Updated Description 5"
            };

            const res = await request(app)
                .patch("/api/v1/networks/network1/gateways/00:00:00:00:00:08")
                .set("Authorization", `Bearer ${token3}`)
                .send(updatedGateway);

            expect(res.status).toBe(403);
            expect(res.body.code).toBe(403);
            expect(res.body.name).toBe("InsufficientRightsError");
            expect(res.body.message).toBe("Forbidden: Insufficient rights");
        });

        it("update a gateway, 404 error, network not found", async () => {
            const updatedGateway = {
                macAddress: "00:00:00:00:00:10",
                name: "Updated Gateway 6",
                description: "Updated Description 6"
            };

            const res = await request(app)
                .patch("/api/v1/networks/network7/gateways/00:00:00:00:00:08")
                .set("Authorization", `Bearer ${token1}`)
                .send(updatedGateway);

            expect(res.status).toBe(404);
            expect(res.body.code).toBe(404);
            expect(res.body.name).toBe("NotFoundError");
            expect(res.body.message).toBe("Entity not found");
        });

        it("update a gateway, 404 error, gateway not found", async () => {
            const updatedGateway = {
                macAddress: "00:00:00:00:00:11",
                name: "Updated Gateway 7",
                description: "Updated Description 7"
            };

            const res = await request(app)
                .patch("/api/v1/networks/network1/gateways/00:00:00:00:00:12")
                .set("Authorization", `Bearer ${token1}`)
                .send(updatedGateway);

            expect(res.status).toBe(404);
            expect(res.body.code).toBe(404);
            expect(res.body.name).toBe("NotFoundError");
            expect(res.body.message).toBe("Gateway with MAC address '00:00:00:00:00:12' not found");
        });

        it("update a gateway, 409 error, gateway already exists", async () => {
            const updatedGateway = {
                macAddress: "00:00:00:00:00:08",
                name: "Updated Gateway 8",
                description: "Updated Description 8"
            };

            const res = await request(app)
                .patch("/api/v1/networks/network1/gateways/00:00:00:00:00:07")
                .set("Authorization", `Bearer ${token1}`)
                .send(updatedGateway);

            expect(res.status).toBe(409);
            expect(res.body.code).toBe(409);
            expect(res.body.name).toBe("ConflictError");
            expect(res.body.message).toBe("Gateway with MAC address '00:00:00:00:00:07' already exists");
        });

        it("delete a gateway", async () => {
            const res = await request(app)
                .delete("/api/v1/networks/network1/gateways/00:00:00:00:00:08")
                .set("Authorization", `Bearer ${token1}`);

            expect(res.status).toBe(204);
        });

        it(" delete a gateway, 403 error, Viewer not authorized", async () => {
            const res = await request(app)
                .delete("/api/v1/networks/network1/gateways/00:00:00:00:00:08")
                .set("Authorization", `Bearer ${token3}`);
            expect(res.status).toBe(403);
            expect(res.body.code).toBe(403);
            expect(res.body.name).toBe("InsufficientRightsError");
            expect(res.body.message).toBe("Forbidden: Insufficient rights");
        });

        it("delete a gateway, 404 error, network not found", async () => {
            const res = await request(app)
                .delete("/api/v1/networks/network7/gateways/00:00:00:00:00:05")
                .set("Authorization", `Bearer ${token1}`);

            expect(res.status).toBe(404);
            expect(res.body.code).toBe(404);
            expect(res.body.name).toBe("NotFoundError");
            expect(res.body.message).toBe("Entity not found");
        });

        it("delete a gateway, 404 error, gateway not found", async () => {
            const res = await request(app)
                .delete("/api/v1/networks/network1/gateways/00:00:00:00:00:08")
                .set("Authorization", `Bearer ${token1}`);

            expect(res.status).toBe(404);
            expect(res.body.code).toBe(404);
            expect(res.body.name).toBe("NotFoundError");
            expect(res.body.message).toBe("Gateway with MAC address '00:00:00:00:00:08' not found");
        });



    });
