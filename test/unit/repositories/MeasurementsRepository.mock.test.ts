import { MeasurementsRepository } from "@repositories/MeasurementsRepository";
import { MeasurementDAO } from "@models/dao/MeasurementDAO";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import { GatewayDAO } from "@models/dao/GatewayDAO";
import { SensorDAO } from "@models/dao/SensorDAO";
import { MeasurementsDAO } from "@models/dao/MeasurementsDAO";
import { BadRequest } from "express-openapi-validator/dist/openapi.validator";

// Mocks for TypeORM repository methods
const mockFind = jest.fn();
const mockFindOne = jest.fn();
const mockSave = jest.fn();
const mockRemove = jest.fn();

// Mock MeasurementRepository functions used inside MeasurementsRepository
const saveMeasurementsMock = jest.fn();
const getMeasurementsByIDMock = jest.fn();

// Mock the AppDataSource to return the mocked repository methods
jest.mock("@database", () => ({
  AppDataSource: {
    getRepository: () => ({
      find: mockFind,
      findOne: mockFindOne,
      save: mockSave,
      remove: mockRemove,
    })
  }
}));

// Mock the MeasurementRepository to return the mocked functions
jest.mock("@repositories/MeasurementRepository", () => ({
  MeasurementRepository: jest.fn().mockImplementation(() => ({
    saveMeasurements: saveMeasurementsMock,
    getMeasurementsByID: getMeasurementsByIDMock,
  })),
}));

describe("MeasurementsRepository: mocked database", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const mockNetworkCode = "TEST-NETWORK";
  const mockGatewayMac = "AA:BB:CC:DD:EE:FF";
  const mockSensorMac = "11:22:33:44:55:66";

  const mockNetwork: NetworkDAO = {
    code: mockNetworkCode,
    name: "Test Network",
    description: "Test Network Description",
    gateways: []
  };

  const mockGateway: GatewayDAO = {
    macAddress: mockGatewayMac,
    name: "Test Gateway",
    description: "Test Gateway Description",
    sensors: [],
    network: mockNetwork
  };

  const mockSensor: SensorDAO = {
    macAddress: mockSensorMac,
    name: "Test Sensor",
    description: "Test Sensor Description",
    variable: "temperature",
    unit: "°C",
    gateway: mockGateway,
    measurements: []
  };

  const mockMeasurementsDAO: MeasurementsDAO = {
    measurementsId: 100,
    sensor: mockSensor,
    singleMeasurements: []
  };

  const mockMeasurements = [
    { createdAt: "2025-02-18T16:00:00Z", value: 25.5 },
    { createdAt: "2025-02-18T16:05:00Z", value: 26.2 }
  ];

  const startDate = "2025-02-18T16:00:00Z";
  const endDate = "2025-02-18T18:00:00Z";

  const repo = new MeasurementsRepository();

  // TEST SAVE MEASUREMENTS
  describe("saveMeasurements", () => {
    // testing save measurements: valid request
    it("find sensor and then save measurements", async () => {
      mockFindOne.mockResolvedValueOnce(mockMeasurementsDAO);
      saveMeasurementsMock.mockResolvedValueOnce(undefined);

      await repo.saveMeasurements(mockSensorMac, mockMeasurements);

      expect(mockFindOne).toHaveBeenCalledWith({
        where: { sensor: { macAddress: mockSensorMac } }
      });
      expect(mockSave).not.toHaveBeenCalled(); // Should not create new collection
      expect(saveMeasurementsMock).toHaveBeenCalledWith(mockMeasurements, mockMeasurementsDAO.measurementsId);
    });

    // testing save measurements: sensor does not exist
    it("saveMeasurements: sensor does not exist", async () => {
      // mock sensor not found
      mockFindOne.mockResolvedValueOnce(undefined);
      mockSave.mockResolvedValueOnce(mockMeasurementsDAO);
      saveMeasurementsMock.mockResolvedValueOnce(undefined);

      await repo.saveMeasurements(mockSensorMac, mockMeasurements);

      expect(mockFindOne).toHaveBeenCalledWith({
        where: { sensor: { macAddress: mockSensorMac } }
      });
      expect(mockSave).toHaveBeenCalledWith({
        sensor: { macAddress: mockSensorMac }
      });
      expect(saveMeasurementsMock).toHaveBeenCalledWith(mockMeasurements, mockMeasurementsDAO.measurementsId);
    });

    // testing save measurements: invalid request for missing createdAt
    it("should validate measurements and throw BadRequest for missing createdAt", async () => {
      const invalidMeasurements = [
        { createdAt: null, value: 25.5 },
        { createdAt: "2025-02-18T16:05:00Z", value: 26.2 }
      ];

      await expect(
        repo.saveMeasurements(mockSensorMac, invalidMeasurements)
      ).rejects.toThrow("'/body/createdAt' must have required property 'createdAt'");

      expect(mockSave).not.toHaveBeenCalled();
      expect(saveMeasurementsMock).not.toHaveBeenCalled();
    });

    // testing save measurements: invalid request for missing value
    it("should validate measurements and throw BadRequest for missing value", async () => {
      const invalidMeasurements = [
        { createdAt: "2025-02-18T16:00:00Z", value: null },
        { createdAt: "2025-02-18T16:05:00Z", value: 26.2 }
      ];

      await expect(
        repo.saveMeasurements(mockSensorMac, invalidMeasurements)
      ).rejects.toThrow("'/body/value' must have required property 'value'");

      expect(mockFindOne).not.toHaveBeenCalled();
    });

  });

  // TEST GET MEASUREMENTS BY SENSOR
  describe("getMeasurementsBySensor", () => {

    const mockMeasurementDAO1: MeasurementDAO = {
      measurementId: 1,
      createdAt: "2025-02-18T16:00:00Z",
      value: 25.5,
      measurements: mockMeasurementsDAO
    };

    const mockMeasurementDAO2: MeasurementDAO = {
      measurementId: 2,
      createdAt: "2025-02-18T16:05:00Z",
      value: 26.2,
      measurements: mockMeasurementsDAO
    };

    // testing get measurements by sensor: valid request
    it("get measurements by sensor", async () => {
      // mock find to return measurements collection
      mockFind.mockResolvedValueOnce([mockMeasurementsDAO]);
      // mock getMeasurementsByID to return individual measurements
      getMeasurementsByIDMock.mockResolvedValueOnce([mockMeasurementDAO1, mockMeasurementDAO2]);

      const result = await repo.getMeasurementsBySensor(mockSensorMac, startDate, endDate);

      expect(mockFind).toHaveBeenCalledWith({
        where: { sensor: { macAddress: mockSensorMac } },
        relations: { singleMeasurements: true, sensor: true }
      });
      expect(getMeasurementsByIDMock).toHaveBeenCalledWith(mockMeasurementsDAO.measurementsId);
      expect(result).toEqual([mockMeasurementDAO1, mockMeasurementDAO2]);
    });

    // testing get measurements by sensor: without date filters
    it("should get measurements by sensor without date filters", async () => {
      mockFind.mockResolvedValueOnce([mockMeasurementsDAO]);
      getMeasurementsByIDMock.mockResolvedValueOnce([mockMeasurementDAO1]);

      const result = await repo.getMeasurementsBySensor(mockSensorMac);

      expect(mockFind).toHaveBeenCalledWith({
        where: { sensor: { macAddress: mockSensorMac } },
        relations: { singleMeasurements: true, sensor: true }
      });
      expect(result).toEqual([mockMeasurementDAO1]);
    });

  });

  // TEST GET MEASUREMENTS BY NETWORK
  describe("getMeasurementsByNetwork", () => {

    const mockMeasurementsDAO2: MeasurementsDAO = {
      measurementsId: 101,
      sensor: {
        ...mockSensor,
        macAddress: "22:33:44:55:66:77"
      },
      singleMeasurements: []
    };

    // testing get measurements by network: valid request
    it("get measurements by network", async () => {

      const mockNetworkMeasurements = [mockMeasurementsDAO, mockMeasurementsDAO2];
      mockFind.mockResolvedValueOnce(mockNetworkMeasurements);

      const result = await repo.getMeasurementsByNetwork(mockNetworkCode, startDate, endDate);

      expect(mockFind).toHaveBeenCalledWith({
        where: { sensor: { gateway: { network: { code: mockNetworkCode } } } },
        relations: ["sensor", "sensor.gateway.network", "singleMeasurements"]
      });
      expect(result).toEqual(mockNetworkMeasurements);
      expect(result).toHaveLength(2);
    });

    // testing get measurements by network: network not found
    it("get measurements by network: network not found", async () => {

      // Mock the return value of .find
      mockFind.mockRejectedValue(new Error("Entity not found"));

      await expect(repo.getMeasurementsByNetwork(mockNetworkCode, startDate, endDate)).rejects.toThrow(
        "Entity not found"
      );
    });
  });
});