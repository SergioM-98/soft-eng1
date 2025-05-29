import { MeasurementRepository } from "../../../src/repositories/MeasurementRepository";
import { MeasurementDAO } from "../../../src/models/dao/MeasurementDAO";
import { GatewayDAO } from "@models/dao/GatewayDAO";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import { SensorDAO } from "@models/dao/SensorDAO";
import { MeasurementsDAO } from "@models/dao/MeasurementsDAO";

const mockFind = jest.fn();
const mockSave = jest.fn();

// Mock the AppDataSource to return the mocked repository methods
jest.mock("@database", () => ({
  AppDataSource: {
    getRepository: () => ({
      find: mockFind,
      save: mockSave,
    })
  }
}));

describe("MeasurementRepository: mocked database", () => {
  const repo = new MeasurementRepository();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  // Mock data setup
  const mockNetworkCode = "TEST-NETWORK";
  const mockGatewayMac = "AA:BB:CC:DD:EE:FF";
  const mockSensorMac = "11:22:33:44:55:66";

  const measurementsId = 100;


  // const mockNetwork: NetworkDAO = {
  //   code: mockNetworkCode,
  //   name: "Test Network",
  //   description: "Test Network Description",
  //   gateways: []
  // };

  // const mockGateway: GatewayDAO = {
  //   macAddress: mockGatewayMac,
  //   name: "Test Gateway",
  //   description: "Test Gateway Description",
  //   sensors: [],
  //   network: mockNetwork
  // };

  // const mockSensor: SensorDAO = {
  //   macAddress: mockSensorMac,
  //   name: "Test Sensor",
  //   description: "Test Sensor Description",
  //   variable: "temperature",
  //   unit: "°C",
  //   gateway: mockGateway,
  //   measurements: []
  // };

  const mockMeasurementDAO1: MeasurementDAO[] = [{
    measurementId: 1,
    createdAt: new Date().toISOString(),
    value: 42,
    measurements: {
      measurementsId: measurementsId,
      sensor: {
        macAddress: mockSensorMac,
        name: "Test Sensor",
        description: "",
        variable: "",
        unit: "",
        gateway: new GatewayDAO,
        measurements: []
      },
      singleMeasurements: [],
    }
  }];

  const mockMeasurement1 = {
    measurementId: 1,
    createdAt: new Date(),
    value: 42
  };

  const mockMeasurement2 = {
    measurementId: 2,
    createdAt: new Date(),
    value: 43
  };

  const mockMeasurements = [mockMeasurement1, mockMeasurement2];

  // SAVE MEASUREMENTS
  describe("saveMeasurements", () => {
    // testing save measurements: valid request
    it("saveMeasurements: saves valid measurements", async () => {



      // mock the save method to resolve successfully
      mockSave.mockResolvedValue(undefined);

      // call the saveMeasurements method
      await repo.saveMeasurements(mockMeasurements, measurementsId);

      // verify that save was called with the correct parameters
      expect(mockSave).toHaveBeenCalledTimes(2);
      expect(mockSave).toHaveBeenCalledWith({
        measurementId: mockMeasurement1.measurementId,
        createdAt: mockMeasurement1.createdAt,
        value: mockMeasurement1.value,
        measurements: { measurementsId: measurementsId }
      });
      expect(mockSave).toHaveBeenCalledWith({
        measurementId: mockMeasurement2.measurementId,
        createdAt: mockMeasurement2.createdAt,
        value: mockMeasurement2.value,
        measurements: { measurementsId: measurementsId }
      });
    });

    // testing save measurements with missing value field
    it("saveMeasurements: throws error for invalid measurements", async () => {
      const measurement = [{
        measurementId: 1,
        createdAt: new Date().toISOString(),
        value: null
      }];

      await expect(repo.saveMeasurements(measurement, measurementsId)).rejects.toThrow(
        "'/body/value' must have required property 'value'"
      );
    });

    // testing save measurements with missing createdAt field
    it("saveMeasurements: throws error for missing fields", async () => {
      const measurement = [{
        measurementId: 1,
        createdAt: null,
        value: 42
      }];

      await expect(repo.saveMeasurements(measurement, measurementsId)).rejects.toThrow(
        "'/body/createdAt' must have required property 'createdAt'"
      );
    });
  });

  // TEST GET MEASUREMENTS BY ID
  describe("getMeasurementsByID", () => {
    // testing get measurements by ID: valid request
    it("getMeasurementsByID: retrieves measurements by ID", async () => {
      mockFind.mockResolvedValue(mockMeasurementDAO1);

      const result = await repo.getMeasurementsByID(measurementsId);

      expect(result).toEqual(mockMeasurementDAO1);
      expect(result).toBeInstanceOf(Array<MeasurementDAO>);

      expect(mockFind).toHaveBeenCalledWith({
        where: { measurements: { measurementsId } },
        relations: ["measurements", "measurements.sensor"]
      });
    });

    // testing get measurements by ID: no measurements found
    it("getMeasurementsByID: returns empty array when no measurements found", async () => {
      const measurementsId = 200;
      mockFind.mockResolvedValue([]);

      const result = await repo.getMeasurementsByID(measurementsId);

      expect(result).toEqual([]);
      expect(result).toHaveLength(0);
      expect(mockFind).toHaveBeenCalledWith({
        where: { measurements: { measurementsId } },
        relations: ["measurements", "measurements.sensor"]
      });
    });
  })
});