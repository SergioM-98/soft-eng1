import request from "supertest";
import { app } from "@app";
import * as authService from "@services/authService";
import * as measurementsController from "@controllers/measurementsController";
import { UserType } from "@models/UserType";
import { NotFoundError } from "@models/errors/NotFoundError";
import { UnauthorizedError } from "@models/errors/UnauthorizedError";
import { InsufficientRightsError } from "@models/errors/InsufficientRightsError";

jest.mock("@services/authService");
jest.mock("@controllers/measurementsController");

describe("MeasurementsRoutes integration", () => {
  const token = "Bearer faketoken";

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("POST /networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/measurements", () => {
    const mockMeasurements = [
      { createdAt: "2025-02-18T17:00:00+01:00", value: 1.8567 }
    ];

    it("stores measurements successfully", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.storeMeasurements as jest.Mock).mockResolvedValue(undefined);

      const response = await request(app)
        .post("/api/v1/networks/NET01/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/measurements")
        .set("Authorization", token)
        .send(mockMeasurements);

      expect(response.status).toBe(201);
      expect(authService.processToken).toHaveBeenCalledWith(token, [UserType.Admin, UserType.Operator]);
      expect(measurementsController.storeMeasurements).toHaveBeenCalledWith(
        "NET01", "94:3F:BE:4C:4A:79", "71:B1:CE:01:C6:A9", mockMeasurements
      );
    });

    it("returns 401 UnauthorizedError", async () => {
      (authService.processToken as jest.Mock).mockImplementation(() => {
        throw new UnauthorizedError("Unauthorized: Invalid token format");
      });

      const response = await request(app)
        .post("/api/v1/networks/NET01/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/measurements")
        .set("Authorization", "Bearer invalid")
        .send(mockMeasurements);

      expect(response.status).toBe(401);
      expect(response.body.message).toMatch(/Unauthorized/);
    });

    it("returns 403 InsufficientRightsError", async () => {
      (authService.processToken as jest.Mock).mockImplementation(() => {
        throw new InsufficientRightsError("Forbidden: Insufficient rights");
      });

      const response = await request(app)
        .post("/api/v1/networks/NET01/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/measurements")
        .set("Authorization", token)
        .send(mockMeasurements);

      expect(response.status).toBe(403);
      expect(response.body.message).toMatch(/Insufficient rights/);
    });

    it("returns 404 when network/gateway/sensor not found", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.storeMeasurements as jest.Mock).mockRejectedValue(
        new NotFoundError("Entity not found")
      );

      const response = await request(app)
        .post("/api/v1/networks/NET01/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/measurements")
        .set("Authorization", token)
        .send(mockMeasurements);

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Entity not found");
    });

    it("handles controller errors", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.storeMeasurements as jest.Mock).mockRejectedValue(
        new Error("Database error")
      );

      const response = await request(app)
        .post("/api/v1/networks/NET01/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/measurements")
        .set("Authorization", token)
        .send(mockMeasurements);

      expect(response.status).toBe(500);
    });
  });

  // GET /networks/{networkCode}/gateways/{gatewayMac}/sensors/{sensorMac}/measurements
  describe("GET /networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/measurements", () => {
    const mockData = {
      sensorMacAddress: "71:B1:CE:01:C6:A9",
      stats: { mean: 23.45, variance: 7.56, upperThreshold: 28.95, lowerThreshold: 17.95 },
      measurements: [
        { createdAt: "2025-02-18T15:30:00Z", value: 25.86, isOutlier: false }
      ]
    };

    it("retrieves sensor measurements successfully", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getMeasurementsBySensor as jest.Mock).mockResolvedValue(mockData);

      const response = await request(app)
        .get("/api/v1/networks/NET01/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/measurements")
        .set("Authorization", token)
        .query({ startDate: "2025-02-18T16:00:00+01:00", endDate: "2025-02-18T18:00:00+01:00" });

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockData);
      expect(authService.processToken).toHaveBeenCalledWith(token, []);
      expect(measurementsController.getMeasurementsBySensor).toHaveBeenCalledWith(
        "NET01", "94:3F:BE:4C:4A:79", "71:B1:CE:01:C6:A9", "2025-02-18T16:00:00+01:00", "2025-02-18T18:00:00+01:00"
      );
    });

    it("returns 401 UnauthorizedError", async () => {
      (authService.processToken as jest.Mock).mockImplementation(() => {
        throw new UnauthorizedError("Unauthorized: Invalid token format");
      });

      const response = await request(app)
        .get("/api/v1/networks/NET01/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/measurements")
        .set("Authorization", "Bearer invalid");

      expect(response.status).toBe(401);
      expect(response.body.message).toMatch(/Unauthorized/);
    });

    it("returns 404 when sensor not found", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getMeasurementsBySensor as jest.Mock).mockRejectedValue(
        new NotFoundError("Entity not found")
      );

      const response = await request(app)
        .get("/api/v1/networks/NET01/gateways/94:3F:BE:4C:4A:79/sensors/nonexistent/measurements")
        .set("Authorization", token);

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Entity not found");
    });

    it("handles controller errors", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getMeasurementsBySensor as jest.Mock).mockRejectedValue(
        new Error("Database error")
      );

      const response = await request(app)
        .get("/api/v1/networks/NET01/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/measurements")
        .set("Authorization", token);

      expect(response.status).toBe(500);
    });
  });

  // GET /networks/{networkCode}/gateways/{gatewayMac}/sensors/{sensorMac}/stats
  describe("GET /networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/stats", () => {
    const mockStats = {
      startDate: "2025-02-18T15:00:00Z",
      endDate: "2025-02-18T17:00:00Z",
      mean: 23.45,
      variance: 7.56,
      upperThreshold: 28.95,
      lowerThreshold: 17.95
    };

    it("retrieves sensor statistics successfully", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getStatsBySensor as jest.Mock).mockResolvedValue(mockStats);

      const response = await request(app)
        .get("/api/v1/networks/NET01/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/stats")
        .set("Authorization", token)
        .query({ startDate: "2025-02-18T16:00:00+01:00", endDate: "2025-02-18T18:00:00+01:00" });

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockStats);
      expect(authService.processToken).toHaveBeenCalledWith(token, []);
      expect(measurementsController.getStatsBySensor).toHaveBeenCalledWith(
        "NET01", "94:3F:BE:4C:4A:79", "71:B1:CE:01:C6:A9", "2025-02-18T16:00:00+01:00", "2025-02-18T18:00:00+01:00"
      );
    });

    it("returns 401 UnauthorizedError", async () => {
      (authService.processToken as jest.Mock).mockImplementation(() => {
        throw new UnauthorizedError("Unauthorized: Invalid token format");
      });

      const response = await request(app)
        .get("/api/v1/networks/NET01/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/stats")
        .set("Authorization", "Bearer invalid");

      expect(response.status).toBe(401);
      expect(response.body.message).toMatch(/Unauthorized/);
    });

    it("returns 404 when sensor not found", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getStatsBySensor as jest.Mock).mockRejectedValue(
        new NotFoundError("Entity not found")
      );

      const response = await request(app)
        .get("/api/v1/networks/NET01/gateways/94:3F:BE:4C:4A:79/sensors/nonexistent/stats")
        .set("Authorization", token);

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Entity not found");
    });

    it("handles controller errors", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getStatsBySensor as jest.Mock).mockRejectedValue(
        new Error("Database error")
      );

      const response = await request(app)
        .get("/api/v1/networks/NET01/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/stats")
        .set("Authorization", token);

      expect(response.status).toBe(500);
    });
  });

  // GET /networks/{networkCode}/gateways/{gatewayMac}/sensors/{sensorMac}/outliers
  describe("GET /networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/outliers", () => {
    const mockOutliers = {
      sensorMacAddress: "71:B1:CE:01:C6:A9",
      stats: { mean: 23.45, variance: 7.56, upperThreshold: 28.95, lowerThreshold: 17.95 },
      measurements: [
        { createdAt: "2025-02-18T15:30:00Z", value: 30.86, isOutlier: true }
      ]
    };

    it("retrieves sensor outliers successfully", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getOutliersBySensor as jest.Mock).mockResolvedValue(mockOutliers);

      const response = await request(app)
        .get("/api/v1/networks/NET01/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/outliers")
        .set("Authorization", token)
        .query({ startDate: "2025-02-18T16:00:00+01:00", endDate: "2025-02-18T18:00:00+01:00" });

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockOutliers);
      expect(authService.processToken).toHaveBeenCalledWith(token, []);
      expect(measurementsController.getOutliersBySensor).toHaveBeenCalledWith(
        "NET01", "94:3F:BE:4C:4A:79", "71:B1:CE:01:C6:A9", "2025-02-18T16:00:00+01:00", "2025-02-18T18:00:00+01:00"
      );
    });

    it("returns 401 UnauthorizedError", async () => {
      (authService.processToken as jest.Mock).mockImplementation(() => {
        throw new UnauthorizedError("Unauthorized: Invalid token format");
      });

      const response = await request(app)
        .get("/api/v1/networks/NET01/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/outliers")
        .set("Authorization", "Bearer invalid");

      expect(response.status).toBe(401);
      expect(response.body.message).toMatch(/Unauthorized/);
    });

    it("returns 404 when sensor not found", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getOutliersBySensor as jest.Mock).mockRejectedValue(
        new NotFoundError("Entity not found")
      );

      const response = await request(app)
        .get("/api/v1/networks/NET01/gateways/94:3F:BE:4C:4A:79/sensors/nonexistent/outliers")
        .set("Authorization", token);

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Entity not found");
    });

    it("handles controller errors", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getOutliersBySensor as jest.Mock).mockRejectedValue(
        new Error("Database error")
      );

      const response = await request(app)
        .get("/api/v1/networks/NET01/gateways/94:3F:BE:4C:4A:79/sensors/71:B1:CE:01:C6:A9/outliers")
        .set("Authorization", token);

      expect(response.status).toBe(500);
    });
  });

  // GET /networks/{networkCode}/measurements
  describe("GET /networks/:networkCode/measurements", () => {
    const mockMeasurements = [
      {
        sensorMacAddress: "71:B1:CE:01:C6:A9",
        stats: { mean: 23.45, variance: 7.56, upperThreshold: 28.95, lowerThreshold: 17.95 },
        measurements: [{ createdAt: "2025-02-18T15:30:00Z", value: 25.86 }]
      }
    ];

    it("retrieves network measurements successfully", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getMeasurementsByNetwork as jest.Mock).mockResolvedValue(mockMeasurements);

      const response = await request(app)
        .get("/api/v1/networks/NET01/measurements")
        .set("Authorization", token)
        .query({
          sensorMacs: ["71:B1:CE:01:C6:A9"],
          startDate: "2025-02-18T16:00:00+01:00",
          endDate: "2025-02-18T18:00:00+01:00"
        });

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockMeasurements);
      expect(authService.processToken).toHaveBeenCalledWith(token, []);
      expect(measurementsController.getMeasurementsByNetwork).toHaveBeenCalledWith(
        "NET01", "2025-02-18T16:00:00+01:00", "2025-02-18T18:00:00+01:00", ["71:B1:CE:01:C6:A9"]
      );
    });

    it("returns 401 UnauthorizedError", async () => {
      (authService.processToken as jest.Mock).mockImplementation(() => {
        throw new UnauthorizedError("Unauthorized: Invalid token format");
      });

      const response = await request(app)
        .get("/api/v1/networks/NET01/measurements")
        .set("Authorization", "Bearer invalid");

      expect(response.status).toBe(401);
      expect(response.body.message).toMatch(/Unauthorized/);
    });

    it("returns 404 when network not found", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getMeasurementsByNetwork as jest.Mock).mockRejectedValue(
        new NotFoundError("Entity not found")
      );

      const response = await request(app)
        .get("/api/v1/networks/NONEXISTENT/measurements")
        .set("Authorization", token);

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Entity not found");
    });

    it("handles controller errors", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getMeasurementsByNetwork as jest.Mock).mockRejectedValue(
        new Error("Database error")
      );

      const response = await request(app)
        .get("/api/v1/networks/NET01/measurements")
        .set("Authorization", token);

      expect(response.status).toBe(500);
    });
  });

  // GET /networks/{networkCode}/stats
  describe("GET /networks/:networkCode/stats", () => {
    const mockStats = [
      {
        sensorMacAddress: "71:B1:CE:01:C6:A9",
        stats: { mean: 23.45, variance: 7.56, upperThreshold: 28.95, lowerThreshold: 17.95 }
      }
    ];

    it("retrieves network statistics successfully", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getStatsByNetwork as jest.Mock).mockResolvedValue(mockStats);

      const response = await request(app)
        .get("/api/v1/networks/NET01/stats")
        .set("Authorization", token)
        .query({
          sensorMacs: ["71:B1:CE:01:C6:A9"],
          startDate: "2025-02-18T16:00:00+01:00",
          endDate: "2025-02-18T18:00:00+01:00"
        });

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockStats);
      expect(authService.processToken).toHaveBeenCalledWith(token, []);
      expect(measurementsController.getStatsByNetwork).toHaveBeenCalledWith(
        "NET01", "2025-02-18T16:00:00+01:00", "2025-02-18T18:00:00+01:00", ["71:B1:CE:01:C6:A9"]
      );
    });

    it("returns 401 UnauthorizedError", async () => {
      (authService.processToken as jest.Mock).mockImplementation(() => {
        throw new UnauthorizedError("Unauthorized: Invalid token format");
      });

      const response = await request(app)
        .get("/api/v1/networks/NET01/stats")
        .set("Authorization", "Bearer invalid");

      expect(response.status).toBe(401);
      expect(response.body.message).toMatch(/Unauthorized/);
    });

    it("returns 404 when network not found", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getStatsByNetwork as jest.Mock).mockRejectedValue(
        new NotFoundError("Entity not found")
      );

      const response = await request(app)
        .get("/api/v1/networks/NONEXISTENT/stats")
        .set("Authorization", token);

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Entity not found");
    });

    it("handles controller errors", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getStatsByNetwork as jest.Mock).mockRejectedValue(
        new Error("Database error")
      );

      const response = await request(app)
        .get("/api/v1/networks/NET01/stats")
        .set("Authorization", token);

      expect(response.status).toBe(500);
    });
  });

  // GET /networks/{networkCode}/outliers
  describe("GET /networks/:networkCode/outliers", () => {
    const mockOutliers = [
      {
        sensorMacAddress: "71:B1:CE:01:C6:A9",
        stats: { mean: 23.45, variance: 7.56, upperThreshold: 28.95, lowerThreshold: 17.95 },
        measurements: [{ createdAt: "2025-02-18T15:30:00Z", value: 30.86, isOutlier: true }]
      }
    ];

    it("retrieves network outliers successfully", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getOutliersByNetwork as jest.Mock).mockResolvedValue(mockOutliers);

      const response = await request(app)
        .get("/api/v1/networks/NET01/outliers")
        .set("Authorization", token)
        .query({
          sensorMacs: ["71:B1:CE:01:C6:A9"],
          startDate: "2025-02-18T16:00:00+01:00",
          endDate: "2025-02-18T18:00:00+01:00"
        });

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockOutliers);
      expect(authService.processToken).toHaveBeenCalledWith(token, []);
      expect(measurementsController.getOutliersByNetwork).toHaveBeenCalledWith(
        "NET01", "2025-02-18T16:00:00+01:00", "2025-02-18T18:00:00+01:00", ["71:B1:CE:01:C6:A9"]
      );
    });

    it("returns 401 UnauthorizedError", async () => {
      (authService.processToken as jest.Mock).mockImplementation(() => {
        throw new UnauthorizedError("Unauthorized: Invalid token format");
      });

      const response = await request(app)
        .get("/api/v1/networks/NET01/outliers")
        .set("Authorization", "Bearer invalid");

      expect(response.status).toBe(401);
      expect(response.body.message).toMatch(/Unauthorized/);
    });

    it("returns 404 when network not found", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getOutliersByNetwork as jest.Mock).mockRejectedValue(
        new NotFoundError("Entity not found")
      );

      const response = await request(app)
        .get("/api/v1/networks/NONEXISTENT/outliers")
        .set("Authorization", token);

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Entity not found");
    });

    it("handles controller errors", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getOutliersByNetwork as jest.Mock).mockRejectedValue(
        new Error("Database error")
      );

      const response = await request(app)
        .get("/api/v1/networks/NET01/outliers")
        .set("Authorization", token);

      expect(response.status).toBe(500);
    });
  });
});