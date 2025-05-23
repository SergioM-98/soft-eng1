import request from "supertest";
import { app } from "@app";
import { generateToken } from "@services/authService";
import { beforeAllE2e, afterAllE2e, TEST_USERS } from "@test/e2e/lifecycle";
import { APP_V1_BASE_URL } from "@config";
import { NetworkRepository } from "@repositories/NetworkRepository";
import { GatewayRepository } from "@repositories/GatewayRepository";
import { Network } from "inspector/promises";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import { GatewayDAO } from "@models/dao/GatewayDAO";
import { SensorRepository } from "@repositories/SensorRepository";

const sensorRoutes = {
  // Genera il path base per le API dei sensori
  base: (networkCode: string, gatewayMac: string): string => 
    `${APP_V1_BASE_URL}/networks/${networkCode}/gateways/${gatewayMac}/sensors`,
  
  // Path per operazioni su tutti i sensori (GET, POST)
  all: (networkCode: string, gatewayMac: string): string => 
    sensorRoutes.base(networkCode, gatewayMac),
  
  // Path per operazioni su un singolo sensore (GET, PATCH, DELETE)
  one: (networkCode: string, gatewayMac: string, sensorMac: string): string => 
    `${sensorRoutes.base(networkCode, gatewayMac)}/${sensorMac}`,
};

let adminToken: string;
let operatorToken: string;
let viewerToken: string;
let testNetwork: NetworkDAO;
let testGateway: GatewayDAO;
const testNetworkCode = "TEST-NETWORK";
const testGatewayMac = "TEST-GATEWAY-MAC";
const testSensor = {
  macAddress: "TEST-SENSOR-MAC",
  name: "Test Sensor",
  description: "Test Sensor Description",
  variable: "humidity",
  unit: "%"
}

describe("Sensors E2E Tests", () => {

  beforeAll(async () => {
    await beforeAllE2e();
    adminToken = generateToken(TEST_USERS.admin);
    operatorToken = generateToken(TEST_USERS.operator);
    viewerToken = generateToken(TEST_USERS.viewer);

    // Create a test network
    const networkRepo = new NetworkRepository();
    testNetwork = await networkRepo.createNetwork(
      testNetworkCode,
      "Test Network",
      "Test Network Description"
    );

    // Create a test gateway
    const gatewayRepo = new GatewayRepository();
    testGateway = await gatewayRepo.createGateway(
      testNetworkCode,
      testGatewayMac,
      "Test Gateway",
      "Test Gateway Description"
    );
  });

  afterAll(async () => {
    await afterAllE2e();
  });
  
  // GET ALL SENSORS
  describe("GET /networks/{networkCode}/gateways/{gatewayMac}/sensors", () => {
    
    it("should return empty array if no sensors exist", async () => {
      // Get all sensors
      const res = await request(app)
        .get(sensorRoutes.all(testNetworkCode, testGatewayMac))
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBe(0);
    });
    
    it("should return 200 and an array of sensors", async () => {
      // Create a test sensor
      await request(app)
        .post(sensorRoutes.all(testNetworkCode, testGatewayMac))
        .set("Authorization", `Bearer ${adminToken}`)
        .send(testSensor);

      // Get all sensors
      const res = await request(app)
        .get(sensorRoutes.all(testNetworkCode, testGatewayMac))
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBe(1);
    });

    it("should return UnauthorizedError for no provided token", async () => {
      const res = await request(app)
        .get(sensorRoutes.all(testNetworkCode, testGatewayMac));

      expect(res.status).toBe(401);
      expect(res.body.name).toBe("UnauthorizedError");
      expect(res.body).toHaveProperty("message");
    });

    it("should return NotFoundError if network does not exist", async () => {
      const res = await request(app)
        .get(sensorRoutes.all("non-existing-network", testGatewayMac))
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(404);
      expect(res.body.name).toBe("NotFoundError");
      expect(res.body).toHaveProperty("message");
    });
  });

  // GET A SENSOR
  describe("GET /networks/{networkCode}/gateways/{gatewayMac}/sensors/{sensorMac}", () => {
    it("should return 200 and the sensor details", async () => {
      // Get the sensor
      const res = await request(app)
        .get(sensorRoutes.one(testNetworkCode, testGatewayMac, testSensor.macAddress))
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      expect(res.body).toMatchObject(testSensor);
    });

    it("should return NotFoundError if sensor does not exist", async () => {
      const res = await request(app)
        .get(sensorRoutes.one(testNetworkCode, testGatewayMac, "non-existing-mac"))
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(404);
      expect(res.body.name).toBe("NotFoundError");
      expect(res.body).toHaveProperty("message");
    });

    it("should return UnauthorizedError for unauthenticated users", async () => {
      const res = await request(app)
        .get(sensorRoutes.one(testNetworkCode, testGatewayMac, testSensor.macAddress));

      expect(res.status).toBe(401);
      expect(res.body.name).toBe("UnauthorizedError");
      expect(res.body).toHaveProperty("message");
    });

    it("should allow access for operators/viewers", async () => {
      const res = await request(app)
        .get(sensorRoutes.one(testNetworkCode, testGatewayMac, testSensor.macAddress))
        .set("Authorization", `Bearer ${viewerToken}`);

      expect(res.status).toBe(200);
      expect(res.body).toMatchObject(testSensor);
    }); 
  });

  // CREATE A SENSOR
  describe("POST /networks/{networkCode}/gateways/{gatewayMac}/sensors", () => {
    beforeEach(async () => {
      try {
        const sensorRepo = new SensorRepository();
        await sensorRepo.deleteSensor(testSensor.macAddress, testGatewayMac);  
      } catch (error) {}
    });

    it("should create a sensor and return 201", async () => {
      const res = await request(app)
        .post(sensorRoutes.all(testNetworkCode, testGatewayMac))
        .set("Authorization", `Bearer ${adminToken}`)
        .send(testSensor);

      expect(res.status).toBe(201);
    });

    it("should return BadRequest if required fields are missing", async () => {
      const res = await request(app)
        .post(sensorRoutes.all(testNetworkCode, testGatewayMac))
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          // Missing name and macAddress fields
          description: "Test Sensor Description",
          variable: "humidity",
          unit: "%"
        });

      expect(res.status).toBe(400);
      expect(res.body.name).toBe("BadRequest");
      expect(res.body).toHaveProperty("message");
    });

    it("should return ConflictError if sensor already exists", async () => {
      // Create the sensor first
      await request(app)
        .post(sensorRoutes.all(testNetworkCode, testGatewayMac))
        .set("Authorization", `Bearer ${adminToken}`)
        .send(testSensor);

      // Try to create the same sensor
      const res = await request(app)
        .post(sensorRoutes.all(testNetworkCode, testGatewayMac))
        .set("Authorization", `Bearer ${adminToken}`)
        .send(testSensor);

      expect(res.status).toBe(409);
      expect(res.body.name).toBe("ConflictError");
      expect(res.body).toHaveProperty("message");
    });

    it("should return InsufficientRightsError for viewer users", async () => {
      const res = await request(app)
        .post(sensorRoutes.all(testNetworkCode, testGatewayMac))
        .set("Authorization", `Bearer ${viewerToken}`)
        .send(testSensor);

      expect(res.status).toBe(403);
      expect(res.body.name).toBe("InsufficientRightsError");
      expect(res.body).toHaveProperty("message");
    });
  });

  // UPDATE A SENSOR
  describe("PATCH /networks/{networkCode}/gateways/{gatewayMac}/sensors/{sensorMac}", () => {
    
    beforeAll(async () => {
      // Create the sensor first
      const sensorRepo = new SensorRepository();
      await sensorRepo.createSensor(
        testSensor.name,
        testSensor.macAddress,
        testSensor.description,
        testSensor.variable,
        testSensor.unit,
        testGatewayMac
      );
    });

    it("should update a sensor and return 204", async () => {

      // Update the sensor
      const updatedSensor = {
        macAddress: "",
        name: "Updated Sensor Name",
        description: "Updated Sensor Description",
        variable: "",
        unit: ""
      };

      const res = await request(app)
        .patch(sensorRoutes.one(testNetworkCode, testGatewayMac, testSensor.macAddress))
        .set("Authorization", `Bearer ${adminToken}`)
        .send(updatedSensor);

      expect(res.status).toBe(204);
      expect(res.body).toEqual({});
    });

    it("should return NotFoundError if sensor does not exist", async () => {
      const res = await request(app)
        .patch(sensorRoutes.one(testNetworkCode, testGatewayMac, "non-existing-mac"))
        .set("Authorization", `Bearer ${adminToken}`)
        .send(testSensor);

      expect(res.status).toBe(404);
      expect(res.body.name).toBe("NotFoundError");
      expect(res.body).toHaveProperty("message");
    });

    it("should return ConflictError if new MAC address already exists", async () => {
      // Create a second sensor
      const secondSensor = {
        ...testSensor,
        macAddress: "SECOND-SENSOR-MAC",
        name: "Second Sensor"
      };

      await request(app)
        .post(sensorRoutes.all(testNetworkCode, testGatewayMac))
        .set("Authorization", `Bearer ${adminToken}`)
        .send(secondSensor);

      // Try to update the first sensor to have the same MAC address as the second sensor
      const res = await request(app)
        .patch(sensorRoutes.one(testNetworkCode, testGatewayMac, testSensor.macAddress))
        .set("Authorization", `Bearer ${adminToken}`)
        .send({...testSensor, macAddress: secondSensor.macAddress });

      expect(res.status).toBe(409);
      expect(res.body.name).toBe("ConflictError");
      expect(res.body).toHaveProperty("message");
    });

    it("should return BadRequest if required fields are missing", async () => {
      const res = await request(app)
        .patch(sensorRoutes.one(testNetworkCode, testGatewayMac, testSensor.macAddress))
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          // Missing name and macAddress fields
          description: "Test Sensor Description",
          variable: "humidity",
          unit: "%"
        });

      expect(res.status).toBe(400);
      expect(res.body.name).toBe("BadRequest");
      expect(res.body).toHaveProperty("message");
    });

    it("should return InsufficientRightsError for viewer users", async () => {
      const res = await request(app)
        .patch(sensorRoutes.one(testNetworkCode, testGatewayMac, testSensor.macAddress))
        .set("Authorization", `Bearer ${viewerToken}`)
        .send(testSensor);

      expect(res.status).toBe(403);
      expect(res.body.name).toBe("InsufficientRightsError");
      expect(res.body).toHaveProperty("message"); 
    });
  });

  // DELETE A SENSOR
  describe("DELETE /networks/{networkCode}/gateways/{gatewayMac}/sensors/{sensorMac}", () => {
    
    beforeEach(async () => {
      // Create the sensor first
      try {
        const sensorRepo = new SensorRepository();
        await sensorRepo.createSensor(
          testSensor.name,
          testSensor.macAddress,
          testSensor.description,
          testSensor.variable,
          testSensor.unit,
          testGatewayMac
        );  
      } catch (error) {}
    });

    it("should delete a sensor and return 204", async () => {
      const res = await request(app)
        .delete(sensorRoutes.one(testNetworkCode, testGatewayMac, testSensor.macAddress))
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(204);
      expect(res.body).toEqual({});
    });

    it("should return NotFoundError if sensor does not exist", async () => {
      const res = await request(app)
        .delete(sensorRoutes.one(testNetworkCode, testGatewayMac, "non-existing-mac"))
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(404);
      expect(res.body.name).toBe("NotFoundError");
      expect(res.body).toHaveProperty("message");
    });

    it("should return InsufficientRightsError for viewer users", async () => {
      const res = await request(app)
        .delete(sensorRoutes.one(testNetworkCode, testGatewayMac, testSensor.macAddress))
        .set("Authorization", `Bearer ${viewerToken}`);

      expect(res.status).toBe(403);
      expect(res.body.name).toBe("InsufficientRightsError");
      expect(res.body).toHaveProperty("message"); 
    });
  });
});
