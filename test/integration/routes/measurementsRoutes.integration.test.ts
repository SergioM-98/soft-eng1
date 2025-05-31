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

  const networkCode = "NET01";
  const gatewayMac = "94:3F:BE:4C:4A:79";
  const sensorMac = "71:B1:CE:01:C6:A9";

  describe("POST /networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/measurements", () => {
    const mockMeasurements = [
      { createdAt: "2025-02-18T17:00:00+01:00", value: 1.8567 }
    ];

    it("stores measurements successfully", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.storeMeasurements as jest.Mock).mockResolvedValue(undefined);

      const response = await request(app)
        .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/measurements`)
        .set("Authorization", token)
        .send(mockMeasurements);

      expect(response.status).toBe(201);
      expect(authService.processToken).toHaveBeenCalledWith(token, [UserType.Admin, UserType.Operator]);
      expect(measurementsController.storeMeasurements).toHaveBeenCalledWith(
        networkCode, gatewayMac, sensorMac, mockMeasurements
      );
    });

    it("returns 401 UnauthorizedError", async () => {
      (authService.processToken as jest.Mock).mockImplementation(() => {
        throw new UnauthorizedError("Unauthorized: No token provided");
      });

      const response = await request(app)
        .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/measurements`)
        .set("Authorization", "Bearer invalid")
        .send(mockMeasurements);

      expect(response.status).toBe(401);
      expect(response.body.message).toMatch("Unauthorized");
    });

    it("returns 403 InsufficientRightsError", async () => {
      (authService.processToken as jest.Mock).mockImplementation(() => {
        throw new InsufficientRightsError("Forbidden: Insufficient rights");
      });

      const response = await request(app)
        .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/measurements`)
        .set("Authorization", token)
        .send(mockMeasurements);

      expect(response.status).toBe(403);
      expect(response.body.message).toMatch("Insufficient rights");
    });

    it("returns 404 when sensor not found", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.storeMeasurements as jest.Mock).mockRejectedValue(
        new NotFoundError("Entity not found")
      );

      const response = await request(app)
        .post(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/nonexistent/measurements`)
        .set("Authorization", token)
        .send(mockMeasurements);

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Entity not found");
    });

    it("returns 404 when gateway not found", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.storeMeasurements as jest.Mock).mockRejectedValue(
        new NotFoundError("Entity not found")
      );

      const response = await request(app)
        .post(`/api/v1/networks/${networkCode}/gateways/nonexistent/sensors/${sensorMac}/measurements`)
        .set("Authorization", token)
        .send(mockMeasurements);

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Entity not found");
    });
    it("returns 404 when network not found", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.storeMeasurements as jest.Mock).mockRejectedValue(
        new NotFoundError("Entity not found")
      );

      const response = await request(app)
        .post(`/api/v1/networks/nonexistent/gateways/${gatewayMac}/sensors/${sensorMac}/measurements`)
        .set("Authorization", token)
        .send(mockMeasurements);

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Entity not found");
    });
  });

  // GET /networks/{networkCode}/gateways/{gatewayMac}/sensors/{sensorMac}/measurements
  describe("GET /networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/measurements", () => {
    const mockData = {
      sensorMacAddress: sensorMac,
      stats: { mean: 23.45, variance: 7.56, upperThreshold: 28.95, lowerThreshold: 17.95 },
      measurements: [
        { createdAt: "2025-02-18T15:30:00Z", value: 25.86, isOutlier: false }
      ]
    };

    it("retrieves sensor measurements successfully", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getMeasurementsBySensor as jest.Mock).mockResolvedValue(mockData);

      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/measurements`)
        .set("Authorization", token)
        .query({ startDate: "2025-02-18T16:00:00+01:00", endDate: "2025-02-18T18:00:00+01:00" });

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockData);
      expect(authService.processToken).toHaveBeenCalledWith(token, []);
      expect(measurementsController.getMeasurementsBySensor).toHaveBeenCalledWith(
        networkCode, gatewayMac, sensorMac, "2025-02-18T16:00:00+01:00", "2025-02-18T18:00:00+01:00"
      );
    });

    it("returns 401 UnauthorizedError", async () => {
      (authService.processToken as jest.Mock).mockImplementation(() => {
        throw new UnauthorizedError("Unauthorized: No token provided");
      });

      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/measurements`)
        .set("Authorization", "Bearer invalid");

      expect(response.status).toBe(401);
      expect(response.body.message).toMatch("Unauthorized");
    });

    it("returns 404 when sensor not found", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getMeasurementsBySensor as jest.Mock).mockRejectedValue(
        new NotFoundError("Entity not found")
      );

      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/nonexistent/measurements`)
        .set("Authorization", token);

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Entity not found");
    });

    it("returns 404 when gateway not found", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getMeasurementsBySensor as jest.Mock).mockRejectedValue(
        new NotFoundError("Entity not found")
      );

      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/nonexistent/sensors/${sensorMac}/measurements`)
        .set("Authorization", token);

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Entity not found");
    });

    it("returns 404 when network not found", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getMeasurementsBySensor as jest.Mock).mockRejectedValue(
        new NotFoundError("Entity not found")
      );

      const response = await request(app)
        .get(`/api/v1/networks/nonexistent/gateways/${sensorMac}/sensors/${sensorMac}/measurements`)
        .set("Authorization", token);

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Entity not found");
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
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/stats`)
        .set("Authorization", token)
        .query({ startDate: "2025-02-18T16:00:00+01:00", endDate: "2025-02-18T18:00:00+01:00" });

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockStats);
      expect(authService.processToken).toHaveBeenCalledWith(token, []);
      expect(measurementsController.getStatsBySensor).toHaveBeenCalledWith(
        networkCode, gatewayMac, sensorMac, "2025-02-18T16:00:00+01:00", "2025-02-18T18:00:00+01:00"
      );
    });

    it("returns 401 UnauthorizedError", async () => {
      (authService.processToken as jest.Mock).mockImplementation(() => {
        throw new UnauthorizedError("Unauthorized: No token provided");
      });

      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/stats`)
        .set("Authorization", "Bearer invalid");

      expect(response.status).toBe(401);
      expect(response.body.message).toMatch("Unauthorized");
    });

    it("returns 404 when sensor not found", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getStatsBySensor as jest.Mock).mockRejectedValue(
        new NotFoundError("Entity not found")
      );

      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/nonexistent/stats`)
        .set("Authorization", token);

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Entity not found");
    });

    it("returns 404 when gateway not found", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getStatsBySensor as jest.Mock).mockRejectedValue(
        new NotFoundError("Entity not found")
      );

      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/nonexistent/sensors/${sensorMac}/stats`)
        .set("Authorization", token);

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Entity not found");
    });
    it("returns 404 when network not found", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getStatsBySensor as jest.Mock).mockRejectedValue(
        new NotFoundError("Entity not found")
      );

      const response = await request(app)
        .get(`/api/v1/networks/nonexistent/gateways/${gatewayMac}/sensors/${sensorMac}/stats`)
        .set("Authorization", token);

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Entity not found");
    });
  });

  // GET /networks/{networkCode}/gateways/{gatewayMac}/sensors/{sensorMac}/outliers
  describe("GET /networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac/outliers", () => {
    const mockOutliers = {
      sensorMacAddress: sensorMac,
      stats: { mean: 23.45, variance: 7.56, upperThreshold: 28.95, lowerThreshold: 17.95 },
      measurements: [
        { createdAt: "2025-02-18T15:30:00Z", value: 30.86, isOutlier: true }
      ]
    };

    it("retrieves sensor outliers successfully", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getOutliersBySensor as jest.Mock).mockResolvedValue(mockOutliers);

      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/outliers`)
        .set("Authorization", token)
        .query({ startDate: "2025-02-18T16:00:00+01:00", endDate: "2025-02-18T18:00:00+01:00" });

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockOutliers);
      expect(authService.processToken).toHaveBeenCalledWith(token, []);
      expect(measurementsController.getOutliersBySensor).toHaveBeenCalledWith(
        networkCode, gatewayMac, sensorMac, "2025-02-18T16:00:00+01:00", "2025-02-18T18:00:00+01:00"
      );
    });

    it("returns 401 UnauthorizedError", async () => {
      (authService.processToken as jest.Mock).mockImplementation(() => {
        throw new UnauthorizedError("Unauthorized: No token provided");
      });

      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/${sensorMac}/outliers`)
        .set("Authorization", "Bearer invalid");

      expect(response.status).toBe(401);
      expect(response.body.message).toMatch("Unauthorized");
    });

    it("returns 404 when sensor not found", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getOutliersBySensor as jest.Mock).mockRejectedValue(
        new NotFoundError("Entity not found")
      );

      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors/nonexistent/outliers`)
        .set("Authorization", token);

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Entity not found");
    });

    it("returns 404 when gateway not found", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getOutliersBySensor as jest.Mock).mockRejectedValue(
        new NotFoundError("Entity not found")
      );

      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/gateways/nonexistent/sensors/${sensorMac}/outliers`)
        .set("Authorization", token);

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Entity not found");
    });
    it("returns 404 when network not found", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getOutliersBySensor as jest.Mock).mockRejectedValue(
        new NotFoundError("Entity not found")
      );

      const response = await request(app)
        .get(`/api/v1/networks/nonexistent/gateways/${gatewayMac}/sensors/${sensorMac}/outliers`)
        .set("Authorization", token);

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Entity not found");
    });
  });

  // GET /networks/{networkCode}/measurements
  describe("GET /networks/:networkCode/measurements", () => {
    const mockMeasurements = [
      {
        sensorMacAddress: sensorMac,
        stats: { mean: 23.45, variance: 7.56, upperThreshold: 28.95, lowerThreshold: 17.95 },
        measurements: [{ createdAt: "2025-02-18T15:30:00Z", value: 25.86 }]
      }
    ];

    it("retrieves network measurements successfully", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getMeasurementsByNetwork as jest.Mock).mockResolvedValue(mockMeasurements);

      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/measurements`)
        .set("Authorization", token)
        .query({
          sensorMacs: [sensorMac],
          startDate: "2025-02-18T16:00:00+01:00",
          endDate: "2025-02-18T18:00:00+01:00"
        });

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockMeasurements);
      expect(authService.processToken).toHaveBeenCalledWith(token, []);
      expect(measurementsController.getMeasurementsByNetwork).toHaveBeenCalledWith(
        networkCode, "2025-02-18T16:00:00+01:00", "2025-02-18T18:00:00+01:00", [sensorMac]
      );
    });

    it("returns 401 UnauthorizedError", async () => {
      (authService.processToken as jest.Mock).mockImplementation(() => {
        throw new UnauthorizedError("Unauthorized: No token provided");
      });

      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/measurements`)
        .set("Authorization", "Bearer invalid");

      expect(response.status).toBe(401);
      expect(response.body.message).toMatch("Unauthorized");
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

    it("return empty results when network has no measurements", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getMeasurementsByNetwork as jest.Mock).mockResolvedValue([]);

      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/measurements`)
        .set("Authorization", token);

      expect(response.status).toBe(200);
      expect(response.body).toEqual([]);
    }
    );
    it("returns 400 Invalid Date", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getMeasurementsByNetwork as jest.Mock).mockResolvedValue([]);

      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/measurements`)
        .set("Authorization", token)
        .query({
          startDate: "not-a-date",
          endDate: "2025-02-18T18:00:00+01:00"
        });

      expect(response.status).toBe(400);
    }
    );
  });

  // GET /networks/{networkCode}/stats
  describe("GET /networks/:networkCode/stats", () => {
    const mockStats = [
      {
        sensorMacAddress: sensorMac,
        stats: { mean: 23.45, variance: 7.56, upperThreshold: 28.95, lowerThreshold: 17.95 }
      }
    ];

    it("retrieves network statistics successfully", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getStatsByNetwork as jest.Mock).mockResolvedValue(mockStats);

      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/stats`)
        .set("Authorization", token)
        .query({
          sensorMacs: [sensorMac],
          startDate: "2025-02-18T16:00:00+01:00",
          endDate: "2025-02-18T18:00:00+01:00"
        });

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockStats);
      expect(authService.processToken).toHaveBeenCalledWith(token, []);
      expect(measurementsController.getStatsByNetwork).toHaveBeenCalledWith(
        networkCode, "2025-02-18T16:00:00+01:00", "2025-02-18T18:00:00+01:00", [sensorMac]
      );
    });

    it("returns 401 UnauthorizedError", async () => {
      (authService.processToken as jest.Mock).mockImplementation(() => {
        throw new UnauthorizedError("Unauthorized: No token provided");
      });

      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/stats`)
        .set("Authorization", "Bearer invalid");

      expect(response.status).toBe(401);
      expect(response.body.message).toMatch("Unauthorized");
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

    it("returns empty results when network has no measurements", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getStatsByNetwork as jest.Mock).mockResolvedValue([]);

      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/stats`)
        .set("Authorization", token);

      expect(response.status).toBe(200);
      expect(response.body).toEqual([]);
    });
    it("returns 400 Invalid Date", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getStatsByNetwork as jest.Mock).mockResolvedValue([]);

      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/stats`)
        .set("Authorization", token)
        .query({
          startDate: "not-a-date",
          endDate: "2025-02-18T18:00:00+01:00"
        });

      expect(response.status).toBe(400);
    }
    );
  });

  // GET /networks/{networkCode}/outliers
  describe("GET /networks/:networkCode/outliers", () => {
    const mockOutliers = [
      {
        sensorMacAddress: sensorMac,
        stats: { mean: 23.45, variance: 7.56, upperThreshold: 28.95, lowerThreshold: 17.95 },
        measurements: [{ createdAt: "2025-02-18T15:30:00Z", value: 30.86, isOutlier: true }]
      }
    ];

    it("retrieves network outliers successfully", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getOutliersByNetwork as jest.Mock).mockResolvedValue(mockOutliers);

      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/outliers`)
        .set("Authorization", token)
        .query({
          sensorMacs: [sensorMac],
          startDate: "2025-02-18T16:00:00+01:00",
          endDate: "2025-02-18T18:00:00+01:00"
        });

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockOutliers);
      expect(authService.processToken).toHaveBeenCalledWith(token, []);
      expect(measurementsController.getOutliersByNetwork).toHaveBeenCalledWith(
        networkCode, "2025-02-18T16:00:00+01:00", "2025-02-18T18:00:00+01:00", [sensorMac]
      );
    });

    it("returns 401 UnauthorizedError", async () => {
      (authService.processToken as jest.Mock).mockImplementation(() => {
        throw new UnauthorizedError("Unauthorized: No token provided");
      });

      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/outliers`)
        .set("Authorization", "Bearer invalid");

      expect(response.status).toBe(401);
      expect(response.body.message).toMatch("Unauthorized");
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

    it("returns empty results when network has no measurements", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getOutliersByNetwork as jest.Mock).mockResolvedValue([]);

      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/outliers`)
        .set("Authorization", token);

      console.log(response.body);

      expect(response.status).toBe(200);
    });

    it("returns 400 Invalid Date", async () => {
      (authService.processToken as jest.Mock).mockResolvedValue(undefined);
      (measurementsController.getOutliersByNetwork as jest.Mock).mockResolvedValue([]);

      const response = await request(app)
        .get(`/api/v1/networks/${networkCode}/outliers`)
        .set("Authorization", token)
        .query({
          startDate: "not-a-date",
          endDate: "2025-02-18T18:00:00+01:00"
        });

      expect(response.status).toBe(400);
    });
  });
});