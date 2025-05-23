import request from "supertest";
import { app } from "@app";
import * as authService from "@services/authService";
import * as sensorController from "@controllers/sensorController";
import { Sensor as SensorDTO } from "@models/dto/Sensor";
import { InsufficientRightsError } from "@models/errors/InsufficientRightsError";
import { ConflictError } from "@models/errors/ConflictError";
import { NotFoundError } from "@models/errors/NotFoundError";

jest.mock("@services/authService");
jest.mock("@controllers/sensorController");

const sensorRoutes = {
  // Genera il path base per le API dei sensori
  base: (networkCode: string, gatewayMac: string): string => 
    `/api/v1/networks/${networkCode}/gateways/${gatewayMac}/sensors`,
  
  // Path per operazioni su tutti i sensori (GET, POST)
  all: (networkCode: string, gatewayMac: string): string => 
    sensorRoutes.base(networkCode, gatewayMac),
  
  // Path per operazioni su un singolo sensore (GET, PATCH, DELETE)
  one: (networkCode: string, gatewayMac: string, sensorMac: string): string => 
    `${sensorRoutes.base(networkCode, gatewayMac)}/${sensorMac}`,
};

describe("Sensor Routes Integration Tests", () => {
  const token = "Bearer faketoken";

  const mockSensor: SensorDTO = {
    macAddress: "TEST-SENSOR-MAC",
    name: "Test Sensor",
    description: "Test Sensor Description",
    variable: "humidity",
    unit: "%"
  };

  const mockNetworkCode = "TEST-NET-MAC";
  const mockGatewayMac = "TEST-GATE-MAC";

  const errorMessage401 = "Unauthorized: No token provided";
  const errorMessage403 = "Forbidden: Insufficient rights";

  beforeEach(() => {
    jest.clearAllMocks();
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
  });

  // GET ALL SENSORS
  describe("GET /networks/:networkCode/gateways/:gatewayMac/sensors", () => {
    
    it("should return all sensors", async () => {
      const mockSensors: SensorDTO[] = [
        { ...mockSensor, macAddress: "    TEST-SENSOR-1" },
        { ...mockSensor, macAddress: "TEST-SENSOR-2" }
      ];

      (sensorController.getAllSensors as jest.Mock).mockResolvedValue(mockSensors);

      const response = await request(app)
        .get(sensorRoutes.all(mockNetworkCode, mockGatewayMac))
        .set("Authorization", token);

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockSensors);
    });

    it("should return NotFoundError if the gateway macAddress not exists", async () => {
      (sensorController.getAllSensors as jest.Mock).mockImplementation(() => {
        throw new NotFoundError(`Gateway with macAddress ${mockGatewayMac} not found`);
      });
    
      const response = await request(app)
        .get(sensorRoutes.all(mockNetworkCode, mockGatewayMac))
        .set("Authorization", token);

      expect(response.status).toBe(404);
      expect(response.body.name).toBe("NotFoundError");
      expect(response.body).toHaveProperty("message");
    });
  });

  // CREATE A SENSOR
  describe("POST /networks/:networkCode/gateways/:gatewayMac/sensors", () => {
    it("should create a sensor", async () => {
      (sensorController.createSensor as jest.Mock).mockResolvedValue(undefined);

      const response = await request(app)
        .post(sensorRoutes.all(mockNetworkCode, mockGatewayMac))
        .set("Authorization", token)
        .send(mockSensor);

      expect(response.status).toBe(201);
      expect(sensorController.createSensor).toHaveBeenCalledWith(
        mockSensor,
        mockGatewayMac,
        mockNetworkCode
      );
    });

    it("should return InsufficientRightsError for viewers users", async () => {
      (authService.processToken as jest.Mock).mockImplementation(() => {
        throw new InsufficientRightsError(errorMessage403);
      });

      const response = await request(app)
        .post(sensorRoutes.all(mockNetworkCode, mockGatewayMac))
        .set("Authorization", token)
        .send(mockSensor);

      expect(response.status).toBe(403);
      expect(response.body.name).toBe("InsufficientRightsError");
      expect(response.body).toHaveProperty("message");
    });

    it("should return ConflictError if the sensor already exists", async () => {
      (sensorController.createSensor as jest.Mock).mockImplementation(() => {
        throw new ConflictError(`Sensor with macAddress ${mockSensor.macAddress} already exists`);
      });

      const response = await request(app)
        .post(sensorRoutes.all(mockNetworkCode, mockGatewayMac))
        .set("Authorization", token)
        .send(mockSensor);

      expect(response.status).toBe(409);
      expect(response.body.name).toBe("ConflictError");
      expect(response.body).toHaveProperty("message");
    });
  });

  // GET A SENSOR
  describe("GET /networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac", () => {
    it("should return a sensor", async () => {
      (sensorController.getSensor as jest.Mock).mockResolvedValue(mockSensor);

      const response = await request(app)
        .get(sensorRoutes.one(mockNetworkCode, mockGatewayMac, mockSensor.macAddress))
        .set("Authorization", token);

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockSensor);
      expect(sensorController.getSensor).toHaveBeenCalledWith(
        mockSensor.macAddress,
        mockGatewayMac,
        mockNetworkCode
      );
    });

    it("should return NotFoundError if the sensor macAddress not exists", async () => {
      (sensorController.getSensor as jest.Mock).mockImplementation(() => {
        throw new NotFoundError(`Sensor with macAddress ${mockSensor.macAddress} not found`);
      });

      const response = await request(app)
        .get(sensorRoutes.one(mockNetworkCode, mockGatewayMac, mockSensor.macAddress))
        .set("Authorization", token);

      expect(response.status).toBe(404);
      expect(response.body.name).toBe("NotFoundError");
      expect(response.body).toHaveProperty("message");
    });
  });

  // UPDATE A SENSOR
  describe("PATCH /networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac", () => {
    
    it("should update a sensor", async () => {
      (sensorController.updateSensor as jest.Mock).mockResolvedValue(undefined);

      const updatedSensor = { ...mockSensor, name: "Updated Sensor" };

      const response = await request(app)
        .patch(sensorRoutes.one(mockNetworkCode, mockGatewayMac, mockSensor.macAddress))
        .set("Authorization", token)
        .send(updatedSensor);

      expect(response.status).toBe(204);
      expect(sensorController.updateSensor).toHaveBeenCalledWith(
        mockSensor.macAddress,
        updatedSensor,
        mockGatewayMac,
        mockNetworkCode
      );
    });

    it("should return InsufficientRightsError for viewers users", async () => {
      (authService.processToken as jest.Mock).mockImplementation(() => {
        throw new InsufficientRightsError(errorMessage403);
      });

      const response = await request(app)
        .patch(sensorRoutes.one(mockNetworkCode, mockGatewayMac, mockSensor.macAddress))
        .set("Authorization", token)
        .send(mockSensor);

      expect(response.status).toBe(403);
      expect(response.body.name).toBe("InsufficientRightsError");
      expect(response.body).toHaveProperty("message");
    });

    it("shoudl return NotFoundError if the network is not found", async () => {
      (sensorController.updateSensor as jest.Mock).mockImplementation(() => {
        throw new NotFoundError(`Network with macAddress ${mockNetworkCode} not found`);
      });

      const response = await request(app)
        .patch(sensorRoutes.one(mockNetworkCode, mockGatewayMac, mockSensor.macAddress))
        .set("Authorization", token)
        .send(mockSensor);

      expect(response.status).toBe(404);
      expect(response.body.name).toBe("NotFoundError");
      expect(response.body).toHaveProperty("message");
    });

    it("should return ConflictError if the sensor macAddress already exists", async () => {
      (sensorController.updateSensor as jest.Mock).mockImplementation(() => {
        throw new ConflictError(`Sensor with macAddress ${mockSensor.macAddress} already exists`);
      });

      const response = await request(app)
        .patch(sensorRoutes.one(mockNetworkCode, mockGatewayMac, mockSensor.macAddress))
        .set("Authorization", token)
        .send(mockSensor);

      expect(response.status).toBe(409);
      expect(response.body.name).toBe("ConflictError");
      expect(response.body).toHaveProperty("message");
    });
  });

  // DELETE A SENSOR
  describe("DELETE /networks/:networkCode/gateways/:gatewayMac/sensors/:sensorMac", () => {
    it("should delete a sensor", async () => {
      (sensorController.deleteSensor as jest.Mock).mockResolvedValue(undefined);

      const response = await request(app)
        .delete(sensorRoutes.one(mockNetworkCode, mockGatewayMac, mockSensor.macAddress))
        .set("Authorization", token);

      expect(response.status).toBe(204);
      expect(sensorController.deleteSensor).toHaveBeenCalledWith(
        mockSensor.macAddress,
        mockGatewayMac,
        mockNetworkCode
      );
    });

    it("should return InsufficientRightsError for viewers users", async () => {
      (authService.processToken as jest.Mock).mockImplementation(() => {
        throw new InsufficientRightsError(errorMessage403);
      });

      const response = await request(app)
        .delete(sensorRoutes.one(mockNetworkCode, mockGatewayMac, mockSensor.macAddress))
        .set("Authorization", token);

      expect(response.status).toBe(403);
      expect(response.body.name).toBe("InsufficientRightsError");
      expect(response.body).toHaveProperty("message");
    });

    it("should return NotFoundError if the sensor is not found", async () => {
      (sensorController.deleteSensor as jest.Mock).mockImplementation(() => {
        throw new NotFoundError(`Sensor with macAddress ${mockSensor.macAddress} not found`);
      });

      const response = await request(app)
        .delete(sensorRoutes.one(mockNetworkCode, mockGatewayMac, mockSensor.macAddress))
        .set("Authorization", token);

      expect(response.status).toBe(404);
      expect(response.body.name).toBe("NotFoundError");
      expect(response.body).toHaveProperty("message");
    });
  });
});
