import request from "supertest";
import { app } from "@app";
import { generateToken } from "@services/authService";
import { beforeAllE2e, afterAllE2e, TEST_USERS } from "@test/e2e/lifecycle";
import { NetworkRepository } from "@repositories/NetworkRepository";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import { GatewayDAO } from "@models/dao/GatewayDAO";
import { GatewayRepository } from "@repositories/GatewayRepository";
import { SensorRepository } from "@repositories/SensorRepository";
import { SensorDAO } from "@models/dao/SensorDAO";

describe("Measurements API (e2e)", () => {

  let adminToken: string;
  let operatorToken: string;
  let viewerToken: string;


  const networkCode = "TEST-MEASUREMENTS-NETWORK";
  const gatewayMac = "TEST-MEASUREMENTS-GATEWAY";
  const sensorMac = "TEST-MEASUREMENTS-SENSOR";
  const sensorMacNoMeasurements = "EMPTY-MEASUREMENTS-SENSOR";


  let testNetwork: NetworkDAO;
  let testGateway: GatewayDAO;
  let testSensor: SensorDAO;

  const sensorData = {
    macAddress: sensorMac,
    name: "Test Measurements Sensor",
    description: "Test Sensor for Measurements",
    variable: "temperature",
    unit: "°C"
  };

  

  beforeAll(async () => {



    // Initialize tokens and test data
    await beforeAllE2e();
    adminToken = generateToken(TEST_USERS.admin);
    operatorToken = generateToken(TEST_USERS.operator);
    viewerToken = generateToken(TEST_USERS.viewer);

    // Create test network
    const networkRepo = new NetworkRepository();
    testNetwork = await networkRepo.createNetwork(
      networkCode,
      "Test Measurements Network",
      "Test Network for Measurements E2E"
    );

    // Create test gateway
    const gatewayRepo = new GatewayRepository();
    testGateway = await gatewayRepo.createGateway(
      networkCode,
      gatewayMac,
      "Test Measurements Gateway",
      "Test Gateway for Measurements E2E"
    );

    // Create test sensor - FIX THE PARAMETER ORDER
    const sensorRepo = new SensorRepository();
    testSensor = await sensorRepo.createSensor(
      sensorData.name,
      sensorData.macAddress,
      sensorData.description,
      sensorData.variable,
      sensorData.unit,
      testGateway.macAddress  // Use the actual gateway MAC from the created gateway
    );

      testSensor = await sensorRepo.createSensor(
        "Empty Measurements Sensor",
        sensorMacNoMeasurements,
        "Sensor with no measurements",
        "temperature",
        "°C",
        testGateway.macAddress
      );

  });

  afterAll(async () => {
    // Clean up test data
    await afterAllE2e();

  });

  // STORE MEASUREMENTS
  describe("POST /networks/{networkCode}/gateways/{gatewayMac}/sensors/{sensorMac}/measurements", () => {

    //  store measurements: 201 Created with admin token
    it("stores measurements successfully with admin token", async () => {
      const measurementData = [
        {
          createdAt: "2025-02-18T17:00:00+01:00",
          value: 25.5
        },
        {
          createdAt: "2025-02-18T17:05:00+01:00",
          value: 26.2
        }
      ];

      const res = await request(app)
        .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/measurements`)
        .set("Authorization", `Bearer ${adminToken}`)
        .send(measurementData);

      expect(res.status).toBe(201);
    });

    //  store measurements: 201 Created with operator token
    it("stores measurements successfully with operator token", async () => {
      const measurementData = [
        {
          createdAt: "2025-02-18T17:00:00+01:00",
          value: 25.5
        },
        {
          createdAt: "2025-02-18T17:05:00+01:00",
          value: 26.2
        }
      ];

      const res = await request(app)
        .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/measurements`)
        .set("Authorization", `Bearer ${operatorToken}`)
        .send(measurementData);

      expect(res.status).toBe(201);
    });

    // store measurements: 401 Unauthorized when no token provided
    it("returns 401 when no token provided", async () => {
      const measurementData = [
        {
          createdAt: "2025-02-18T17:20:00+01:00",
          value: 25.0
        }
      ];

      const res = await request(app)
        .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/measurements`)
        .send(measurementData);

      expect(res.status).toBe(401);
      expect(res.body).toHaveProperty("message");
    });

    // store measurements: 400 Bad Request for invalid data format
    it("returns 400 for invalid measurement data", async () => {
      const invalidData = [
        {
          createdAt: "invalid-date",
          value: "not-a-number"
        }
      ];

      const res = await request(app)
        .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/measurements`)
        .set("Authorization", `Bearer ${adminToken}`)
        .send(invalidData);

      expect(res.status).toBe(400);
    });

    // store measurements: 403 Forbidden for viewer token

    it("stores measurements successfully with admin token", async () => {
      const measurementData = [
        {
          createdAt: "2025-02-18T17:00:00+01:00",
          value: 25.5
        },
        {
          createdAt: "2025-02-18T17:05:00+01:00",
          value: 26.2
        }
      ];

      const res = await request(app)
        .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/measurements`)
        .set("Authorization", `Bearer ${adminToken}`)
        .send(measurementData);

      expect(res.status).toBe(201);
    });

    // store measurements: 404 for non-existent network
    it("returns 404 for non-existent network", async () => {
      const measurementData = [
        {
          createdAt: "2025-02-18T17:25:00+01:00",
          value: 25.0
        }
      ];

      const res = await request(app)
        .post(`/api/v1/networks/INVALID/gateways/${gatewayMac}/sensors/${sensorMac}/measurements`)
        .set("Authorization", `Bearer ${operatorToken}`)
        .send(measurementData);

      expect(res.status).toBe(404);
    });

    // store measurements: 404 for non-existent gateway
    it("returns 404 for non-existent gateway", async () => {
      const measurementData = [
        {
          createdAt: "2025-02-18T17:30:00+01:00",
          value: 25.0
        }
      ];

      const res = await request(app)
        .post(`/api/v1/networks/${networkCode}/gateways/INVALID/sensors/${sensorMac}/measurements`)
        .set("Authorization", `Bearer ${adminToken}`)
        .send(measurementData);

      expect(res.status).toBe(404);

    });

    // store measurements: 404 for non-existent sensor
    it("returns 404 for non-existent sensor", async () => {
      const measurementData = [
        {
          createdAt: "2025-02-18T17:35:00+01:00",
          value: 25.0
        }
      ];

      const res = await request(app)
        .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/INVALID/measurements`)
        .set("Authorization", `Bearer ${adminToken}`)
        .send(measurementData);

      expect(res.status).toBe(404);
    });

    // store measurements: 400 Invalid Request for missing fields
    it("returns 400 for missing fields in measurement data", async () => {
      const invalidData = [
        {
          createdAt: "2025-02-18T17:40:00+01:00"
          // Missing value field
        }
      ];

      const res = await request(app)
        .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/measurements`)
        .set("Authorization", `Bearer ${adminToken}`)
        .send(invalidData);

      expect(res.status).toBe(400);
    }
    );
  });

  // GET MEASUREMENTS OF A SENSOR
  describe("GET /networks/{networkCode}/gateways/{gatewayMac}/sensors/{sensorMac}/measurements", () => {

    // get sensor measurements: 200 OK
    it("retrieves sensor measurements", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/measurements`)
        .set("Authorization", `Bearer ${adminToken}`)
        .query({
          startDate: "2025-02-18T16:00:00+01:00",
          endDate: "2025-02-18T18:00:00+01:00"
        });
      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("sensorMacAddress", sensorMac);
      expect(res.body).toHaveProperty("stats");
      expect(res.body).toHaveProperty("measurements");
      expect(Array.isArray(res.body.measurements)).toBe(true);

      if (res.body.measurements.length > 0) {
        expect(res.body.measurements[0]).toHaveProperty("createdAt");
        expect(res.body.measurements[0]).toHaveProperty("value");
        expect(res.body.measurements[0]).toHaveProperty("isOutlier");
      }
    });

    // get sensor measurements: 200 OK without date filters
    it("retrieves measurements without date filters", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/measurements`)
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("sensorMacAddress", sensorMac);
      expect(res.body).toHaveProperty("measurements");
    });

    // get sensor measurements: 400 Bad Request for invalid date format
    it("returns 400 for invalid date format", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/measurements`)
        .set("Authorization", `Bearer ${adminToken}`)
        .query({
          startDate: "invalide-date-format", // Invalid date format
          endDate: "2025-02-18T18:00:00+01:00"
        });

      expect(res.status).toBe(400);
    });

    // get sensor measurements: 404 for non-existent network 
    it("returns 404 for non-existent network", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/inexistent/gateways/${gatewayMac}/sensors/${sensorMac}/measurements`)
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(404);
    });


    // get sensor measurements: 200 OK with only startDate filter
    it("retrieves sensor measurements with operator token and one date filter", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/measurements`)
        .set("Authorization", `Bearer ${operatorToken}`)
        .query({
          startDate: "2025-02-18T16:00:00+01:00"
        });

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body.measurements)).toBe(true);
    });
  });

  // GET SENSOR STATISTICS
  describe("GET /networks/{networkCode}/gateways/{gatewayMac}/sensors/{sensorMac}/stats", () => {

    // get sensor statistics: 200 OK
    it("retrieves sensor statistics", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/stats`)
        .set("Authorization", `Bearer ${adminToken}`)
        .query({
          startDate: "2025-02-18T16:00:00+01:00",
          endDate: "2025-02-18T18:00:00+01:00"
        });

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("startDate");
      expect(res.body).toHaveProperty("endDate");
      expect(res.body).toHaveProperty("mean");
      expect(res.body).toHaveProperty("variance");
      expect(res.body).toHaveProperty("upperThreshold");
      expect(res.body).toHaveProperty("lowerThreshold");
    });

    // get sensor statistics: 200 OK with no date filters
    it("retrieves sensor statistics", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/stats`)
        .set("Authorization", `Bearer ${viewerToken}`)

      expect(res.status).toBe(200);
    });

    // get sensor statistics: 401 Unauthorized when no token provided
    it("returns 401 when no token provided", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/stats`);

      expect(res.status).toBe(401);
    });
    // get sensor statistics: 404 for non-existent network
    it("returns 404 for non-existent network", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/INVALID/gateways/${gatewayMac}/sensors/${sensorMac}/stats`)
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(404);
    }
    );

    // get sensor statistics: 404 for non-existent gateway
    it("returns 404 for non-existent gateway", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/INVALID/sensors/${sensorMac}/stats`)
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(404);
    }
    );
    // get sensor statistics: 404 for non-existent sensor
    it("returns 404 for non-existent sensor", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/INVALID/stats`)
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(404);
    }
    );

    // get sensor statistics: 200 OK with no measurements
    it("returns statistics with default values when sensor has no measurements", async () => {

      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMacNoMeasurements}/stats`)
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      expect(res.body.mean).toBe(0);
      expect(res.body.variance).toBe(0);
      expect(res.body.upperThreshold).toBe(0);
      expect(res.body.lowerThreshold).toBe(0);
    });
  });

  describe("GET /networks/{networkCode}/gateways/{gatewayMac}/sensors/{sensorMac}/outliers", () => {

    // get sensor outliers: 200 OK
    it("retrieves sensor outliers", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/outliers`)
        .set("Authorization", `Bearer ${adminToken}`)
        .query({
          startDate: "2025-02-18T16:00:00+01:00",
          endDate: "2025-02-18T18:00:00+01:00"
        });

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("sensorMacAddress", sensorMac);
      expect(res.body).toHaveProperty("stats");
      expect(res.body).toHaveProperty("measurements");
      expect(Array.isArray(res.body.measurements)).toBe(true);

      // All returned measurements should be outliers
      res.body.measurements.forEach((measurement: any) => {
        expect(measurement.isOutlier).toBe(true);
      });
    });

    // get sensor outliers: 401 Unauthorized when no token provided
    it("returns 401 when no token provided", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/outliers`);

      expect(res.status).toBe(401);
    });

    // get sensor outliers: 404 for non-existent sensor
    it("returns 404 for non-existent sensor", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/INVALID/outliers`)
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(404);
    }
    );
    // get sensor outliers: 404 for non-existent gateway
    it("returns 404 for non-existent gateway", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/INVALID/sensors/${sensorMac}/outliers`)
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(404);
    }
    );
    // get sensor outliers: 404 for non-existent network
    it("returns 404 for non-existent network", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/INVALID/gateways/${gatewayMac}/sensors/${sensorMac}/outliers`)
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(404);
    }
    );
  });

  describe("GET /networks/{networkCode}/measurements", () => {

    // get network measurements: 200 OK
    it("retrieves network measurements", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/measurements`)
        .set("Authorization", `Bearer ${adminToken}`)
        .query({
          startDate: "2025-02-18T16:00:00+01:00",
          endDate: "2025-02-18T18:00:00+01:00"
        });

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);

      // Check if the first measurement has the expected properties
      if (res.body.length > 0) {
        expect(res.body[0]).toHaveProperty("sensorMacAddress");
        expect(res.body[0]).toHaveProperty("stats");
        expect(res.body[0].stats).toHaveProperty("mean");
        expect(res.body[0].stats).toHaveProperty("variance");
      }
    });

    // get network measurements: 200 OK without date filters
    it("retrieves network measurements without date filters", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/measurements`)
        .set("Authorization", `Bearer ${viewerToken}`)

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });

    // get network measurements: 200 OK and one date filter
    it("retrieves network measurements and one date filter", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/measurements`)
        .set("Authorization", `Bearer ${operatorToken}`)
        .query({
          startDate: "2025-02-18T16:00:00+01:00"
        });

      expect(res.status).toBe(200);
    });

    // get network measurements: 401 Unauthorized when no token provided
    it("returns 401 when no token provided", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/measurements`);

      expect(res.status).toBe(401);
    });

    // get network measurements: 404 for non-existent network
    it("returns 404 for non-existent network", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/INVALID/measurements`)
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(404);
    });

    // get network measurements: 400 Bad Request for invalid date format
    it("returns 400 for invalid date format", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/measurements`)
        .set("Authorization", `Bearer ${adminToken}`)
        .query({
          startDate: "ciao",
          endDate: "2032-02-18T18:00:00+01:00"
        });

      expect(res.status).toBe(400);
    });
  });

  // GET NETWORK STATISTICS
  describe("GET /networks/{networkCode}/stats", () => {

    // get network statistics: 200 OK
    it("retrieves network statistics", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/stats`)
        .set("Authorization", `Bearer ${adminToken}`)
        .query({
          startDate: "2025-02-18T16:00:00+01:00",
          endDate: "2025-02-18T18:00:00+01:00"
        });

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);

      // Check if the first measurement has the expected properties
      if (res.body.length > 0) {
        expect(res.body[0]).toHaveProperty("sensorMacAddress");
        expect(res.body[0]).toHaveProperty("stats");
        expect(res.body[0].stats).toHaveProperty("mean");
        expect(res.body[0].stats).toHaveProperty("variance");
      }
    });

    // get network statistics: 200 OK without date filters
    it("retrieves network statistics without date filters", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/stats`)
        .set("Authorization", `Bearer ${viewerToken}`);

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });

    // get network statistics: 401 Unauthorized when no token provided
    it("returns 401 when no token provided", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/stats`);

      expect(res.status).toBe(401);
    });

    // get network statistics: 400 Bad Request for invalid date format
    it("returns 400 for invalid date format", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/stats`)
        .set("Authorization", `Bearer ${adminToken}`)
        .query({
          startDate: "invalid-date",
          endDate: "2025-02-18T18:00:00+01:00"
        });

      expect(res.status).toBe(400);
    }
    );
  });

  // GET NETWORK OUTLIERS
  describe("GET /networks/{networkCode}/outliers", () => {

    // get network outliers: 200 OK
    it("retrieves network outliers", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/outliers`)
        .set("Authorization", `Bearer ${adminToken}`)
        .query({
          startDate: "2025-02-18T16:00:00+01:00",
          endDate: "2025-02-18T18:00:00+01:00"
        });

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);

      if (res.body.length > 0) {
        expect(res.body[0]).toHaveProperty("sensorMacAddress");
        expect(res.body[0]).toHaveProperty("stats");
        expect(res.body[0]).toHaveProperty("measurements");

        // All measurements should be outliers
        res.body[0].measurements.forEach((measurement: any) => {
          expect(measurement.isOutlier).toBe(true);
        });
      }
    });

    // get network outliers: 200 OK without date filters
    it("retrieves network outliers without date filters", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/${networkCode}/outliers`)
        .set("Authorization", `Bearer ${viewerToken}`);

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });

    // get network outliers: 404 for non-existent network
    it("returns 404 for non-existent network", async () => {
      const res = await request(app)
        .get(`/api/v1/networks/INVALID/outliers`)
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(404);
    });
  });
});


