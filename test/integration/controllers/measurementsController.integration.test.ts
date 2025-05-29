import * as measurementsController from "@controllers/measurementsController";
import { MeasurementsRepository } from "@repositories/MeasurementsRepository";
import { computeStats } from "@utils";
import { mapMeasurementsDAOToDTO } from "@services/mapperService";
import * as validationService from "@services/validationService";
import { GatewayDAO } from "@models/dao/GatewayDAO";
import { MeasurementDAO } from "@models/dao/MeasurementDAO";
import { MeasurementsDAO } from "@models/dao/MeasurementsDAO";
import { SensorDAO } from "@models/dao/SensorDAO";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import { NotFoundError } from "@models/errors/NotFoundError";

jest.mock("@repositories/MeasurementsRepository");
jest.mock("@services/mapperService");
jest.mock("@services/validationService");
jest.mock("@utils");

describe("MeasurementsController integration", () => {
  // mock data used throughout all tests
  const mockNetworkCode = "NET01";
  const mockGatewayMac = "94:3F:BE:4C:4A:79";
  const mockSensorMac = "71:B1:CE:01:C6:A9";

  const mockNetworkDAO: NetworkDAO = {
    code: mockNetworkCode,
    name: "Test Network",
    description: "Test Network Description",
    gateways: []
  };

  const mockGatewayDAO: GatewayDAO = {
    macAddress: mockGatewayMac,
    name: "Test Gateway",
    description: "Test Gateway Description",
    sensors: [],
    network: mockNetworkDAO
  };

  const mockSensorDAO: SensorDAO = {
    macAddress: mockSensorMac,
    name: "Test Sensor",
    description: "Test Sensor Description",
    variable: "temperature",
    unit: "C",
    gateway: mockGatewayDAO,
    measurements: []
  };

  const mockMeasurementDAOs: MeasurementDAO[] = [
    {
      measurementId: 1,
      value: 25.86,
      createdAt: "2025-02-18T15:30:00Z",
      measurements: undefined
    },
    {
      measurementId: 2,
      value: 22.14,
      createdAt: "2025-02-18T16:30:00Z",
      measurements: undefined
    }
  ];

  const mockMeasurementsDAO: MeasurementsDAO = {
    measurementsId: 1,
    sensor: mockSensorDAO,
    singleMeasurements: mockMeasurementDAOs
  };

  const mockStats = {
    startDate: "2025-02-18T15:00:00Z",
    endDate: "2025-02-18T17:00:00Z",
    mean: 24.0,
    variance: 3.46,
    upperThreshold: 27.72,
    lowerThreshold: 20.28
  };

  const mockMappedMeasurements = {
    sensorMacAddress: mockSensorMac,
    stats: mockStats,
    measurements: [
      { createdAt: "2025-02-18T15:30:00Z", value: 25.86, isOutlier: false },
      { createdAt: "2025-02-18T16:30:00Z", value: 22.14, isOutlier: false }
    ]
  };

  const mockMappedWithOutliers = {
    sensorMacAddress: mockSensorMac,
    stats: mockStats,
    measurements: [
      { createdAt: "2025-02-18T15:30:00Z", value: 25.86, isOutlier: false },
      { createdAt: "2025-02-18T16:30:00Z", value: 30.5, isOutlier: true }
    ]
  };

  const dateRange = {
    startDate: "2025-02-18T16:00:00+01:00",
    endDate: "2025-02-18T18:00:00+01:00"
  };

  // Helper functions to reduce repetition
  const mockSuccessfulValidation = () => {
    (validationService.checkNetworkExistence as jest.Mock).mockResolvedValue(undefined);
    (validationService.checkGatewayExistence as jest.Mock).mockResolvedValue(undefined);
    (validationService.checkSensorExistence as jest.Mock).mockResolvedValue(undefined);
  };

  const mockSuccessfulRepository = () => {
    (MeasurementsRepository as jest.Mock).mockImplementation(() => ({
      saveMeasurements: jest.fn().mockResolvedValue(undefined),
      getMeasurementsBySensor: jest.fn().mockResolvedValue(mockMeasurementDAOs),
      getMeasurementsByNetwork: jest.fn().mockResolvedValue([mockMeasurementsDAO])
    }));
  };

  const mockSuccessfulUtils = () => {
    (computeStats as jest.Mock).mockReturnValue(mockStats);
    (mapMeasurementsDAOToDTO as jest.Mock).mockReturnValue(mockMappedMeasurements);
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  // MOCK STORE MEASUREMENTS
  describe("storeMeasurements", () => {

    const inputMeasurements = [
      { createdAt: "2025-02-18T17:00:00+01:00", value: 1.8567 }
    ];

    // store measurements successfully: validation and repository integration
    it("stores measurements successfully: validation and repository integration", async () => {
      mockSuccessfulValidation();
      mockSuccessfulRepository();

      const result = await measurementsController.storeMeasurements(
        mockNetworkCode, mockGatewayMac, mockSensorMac, inputMeasurements
      );

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith(mockNetworkCode);
      expect(validationService.checkGatewayExistence).toHaveBeenCalledWith(mockNetworkCode, mockGatewayMac);
      expect(validationService.checkSensorExistence).toHaveBeenCalledWith(mockSensorMac, mockGatewayMac);
      expect(result).toBeUndefined();
    });

    // store measurements error: network does not exist 
    it("throws error when network does not exist", async () => {
      (validationService.checkNetworkExistence as jest.Mock).mockRejectedValue(
        new NotFoundError("Network with code INVALID not found")
      );

      await expect(measurementsController.storeMeasurements(
        "INVALID", mockGatewayMac, mockSensorMac, inputMeasurements
      )).rejects.toThrow("Network with code INVALID not found");

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith("INVALID");
      expect(validationService.checkGatewayExistence).not.toHaveBeenCalled();
      expect(validationService.checkSensorExistence).not.toHaveBeenCalled();
    });

    // store measurements error: gateway does not exist
    it("throws error when gateway does not exist", async () => {
      (validationService.checkNetworkExistence as jest.Mock).mockResolvedValue(undefined);
      (validationService.checkGatewayExistence as jest.Mock).mockRejectedValue(
        new NotFoundError("Gateway with MAC address INVALID not found")
      );

      await expect(measurementsController.storeMeasurements(
        mockNetworkCode, "INVALID", mockSensorMac, inputMeasurements
      )).rejects.toThrow("Gateway with MAC address INVALID not found");

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith(mockNetworkCode);
      expect(validationService.checkGatewayExistence).toHaveBeenCalledWith(mockNetworkCode, "INVALID");
      expect(validationService.checkSensorExistence).not.toHaveBeenCalled();
    });

    // store measurements error: sensor does not exist
    it("throws error when sensor does not exist", async () => {
      (validationService.checkNetworkExistence as jest.Mock).mockResolvedValue(undefined);
      (validationService.checkGatewayExistence as jest.Mock).mockResolvedValue(undefined);
      (validationService.checkSensorExistence as jest.Mock).mockRejectedValue(
        new NotFoundError("Sensor with MAC address INVALID not found")
      );

      await expect(measurementsController.storeMeasurements(
        mockNetworkCode, mockGatewayMac, "INVALID", inputMeasurements
      )).rejects.toThrow("Sensor with MAC address INVALID not found");

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith(mockNetworkCode);
      expect(validationService.checkGatewayExistence).toHaveBeenCalledWith(mockNetworkCode, mockGatewayMac);
      expect(validationService.checkSensorExistence).toHaveBeenCalledWith("INVALID", mockGatewayMac);
    });

  });

  describe("getMeasurementsBySensor", () => {

    // get measurements by sensor: valid request
    it("get measurements by sensor ", async () => {
      mockSuccessfulValidation();
      mockSuccessfulRepository();
      mockSuccessfulUtils();

      const result = await measurementsController.getMeasurementsBySensor(
        mockNetworkCode, mockGatewayMac, mockSensorMac, dateRange.startDate, dateRange.endDate
      );

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith(mockNetworkCode);
      expect(validationService.checkGatewayExistence).toHaveBeenCalledWith(mockNetworkCode, mockGatewayMac);
      expect(computeStats).toHaveBeenCalledWith([25.86, 22.14], dateRange.startDate, dateRange.endDate);
      expect(mapMeasurementsDAOToDTO).toHaveBeenCalledWith({
        sensorMac: mockSensorMac,
        stats: mockStats,
        measurements: mockMeasurementDAOs
      });
      expect(result).toEqual(mockMappedMeasurements);
    });

    // get measurements by sensor: network validation fails
    it("throws error when network validation fails", async () => {
      (validationService.checkNetworkExistence as jest.Mock).mockRejectedValue(
        new NotFoundError("Network with code INVALID not found")
      );

      await expect(measurementsController.getMeasurementsBySensor(
        "INVALID", mockGatewayMac, mockSensorMac, dateRange.startDate, dateRange.endDate
      )).rejects.toThrow("Network with code INVALID not found");

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith("INVALID");
      expect(validationService.checkGatewayExistence).not.toHaveBeenCalled();
    });

    // get measurements by sensor: gateway validation fails
    it("throws error when gateway validation fails", async () => {
      (validationService.checkNetworkExistence as jest.Mock).mockResolvedValue(undefined);
      (validationService.checkGatewayExistence as jest.Mock).mockRejectedValue(
        new NotFoundError("Gateway with MAC address INVALID not found")
      );

      await expect(measurementsController.getMeasurementsBySensor(
        mockNetworkCode, "INVALID", mockSensorMac, dateRange.startDate, dateRange.endDate
      )).rejects.toThrow("Gateway with MAC address INVALID not found");

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith(mockNetworkCode);
      expect(validationService.checkGatewayExistence).toHaveBeenCalledWith(mockNetworkCode, "INVALID");
    });
  });

  // GET STATS BY SENSOR
  describe("getStatsBySensor", () => {

    // Retrieves statistics for a specific sensor
    it("retrieves only statistics", async () => {
      mockSuccessfulValidation();
      mockSuccessfulRepository();
      mockSuccessfulUtils();

      const result = await measurementsController.getStatsBySensor(
        mockNetworkCode, mockGatewayMac, mockSensorMac, dateRange.startDate, dateRange.endDate
      );

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith(mockNetworkCode);
      expect(validationService.checkGatewayExistence).toHaveBeenCalledWith(mockNetworkCode, mockGatewayMac);
      expect(computeStats).toHaveBeenCalledWith([25.86, 22.14], dateRange.startDate, dateRange.endDate);
      expect(mapMeasurementsDAOToDTO).toHaveBeenCalledWith({
        sensorMac: mockSensorMac,
        stats: mockStats,
        measurements: mockMeasurementDAOs
      });

      expect(result).toEqual(mockStats);
    });

    // retrieves statistics for a specific sensor: network validation fails
    it("throws error when network validation fails", async () => {
      (validationService.checkNetworkExistence as jest.Mock).mockRejectedValue(
        new NotFoundError("Network with code INVALID not found")
      );

      await expect(measurementsController.getStatsBySensor(
        "INVALID", mockGatewayMac, mockSensorMac, dateRange.startDate, dateRange.endDate
      )).rejects.toThrow("Network with code INVALID not found");

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith("INVALID");
      expect(validationService.checkGatewayExistence).not.toHaveBeenCalled();
    }
    );

  });

  // GET OUTLIERS BY SENSOR
  describe("getOutliersBySensor", () => {

    // Retrieves outliers for a specific sensor
    it("retrieves only outlier measurements", async () => {
      mockSuccessfulValidation();
      mockSuccessfulRepository();

      (computeStats as jest.Mock).mockReturnValue(mockStats);
      (mapMeasurementsDAOToDTO as jest.Mock).mockReturnValue(mockMappedWithOutliers);

      const result = await measurementsController.getOutliersBySensor(
        mockNetworkCode, mockGatewayMac, mockSensorMac, dateRange.startDate, dateRange.endDate
      );

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith(mockNetworkCode);
      expect(validationService.checkGatewayExistence).toHaveBeenCalledWith(mockNetworkCode, mockGatewayMac);
      expect(computeStats).toHaveBeenCalledWith([25.86, 22.14], dateRange.startDate, dateRange.endDate);
      expect(mapMeasurementsDAOToDTO).toHaveBeenCalledWith({
        sensorMac: mockSensorMac,
        stats: mockStats,
        measurements: mockMeasurementDAOs
      });

      // Should filter and return only outliers
      const expectedResult = {
        sensorMacAddress: mockSensorMac,
        stats: mockStats,
        measurements: [
          { createdAt: "2025-02-18T16:30:00Z", value: 30.5, isOutlier: true }
        ]
      };
      expect(result).toEqual(expectedResult);
    });

    // retrieves outliers for a specific sensor: network validation fails
    it("throws error when network validation fails", async () => {
      (validationService.checkNetworkExistence as jest.Mock).mockRejectedValue(
        new NotFoundError("Network with code INVALID not found")
      );

      await expect(measurementsController.getOutliersBySensor(
        "INVALID", mockGatewayMac, mockSensorMac, dateRange.startDate, dateRange.endDate
      )).rejects.toThrow("Network with code INVALID not found");

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith("INVALID");
      expect(validationService.checkGatewayExistence).not.toHaveBeenCalled();
    }
    );
  });

  // GET MEASUREMENTS BY NETWORK
  describe("getMeasurementsByNetwork", () => {

    // Retrieves measurements for all sensors in a network
    it("retrieves measurements for all sensors in network", async () => {
      (validationService.checkNetworkExistence as jest.Mock).mockResolvedValue(undefined);
      mockSuccessfulRepository();
      mockSuccessfulUtils();

      const result = await measurementsController.getMeasurementsByNetwork(
        mockNetworkCode, dateRange.startDate, dateRange.endDate
      );

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith(mockNetworkCode);
      expect(result).toEqual([mockMappedMeasurements]);
    });

    // retrieves measurements for all sensors in a network: network validation fails
    it("throws error when network validation fails", async () => {
      (validationService.checkNetworkExistence as jest.Mock).mockRejectedValue(
        new NotFoundError("Network with code INVALID not found")
      );

      await expect(measurementsController.getMeasurementsByNetwork(
        "INVALID", dateRange.startDate, dateRange.endDate
      )).rejects.toThrow("Network with code INVALID not found");

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith("INVALID");
    }
    );
  });

  // GET STATS BY NETWORK
  describe("getStatsByNetwork", () => {

    // Retrieves statistics for all sensors in a network
    it("retrieves statistics for all sensors in network: repository and controller integration", async () => {
      (validationService.checkNetworkExistence as jest.Mock).mockResolvedValue(undefined);
      mockSuccessfulRepository();
      mockSuccessfulUtils();

      const result = await measurementsController.getStatsByNetwork(
        mockNetworkCode, dateRange.startDate, dateRange.endDate
      );

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith(mockNetworkCode);

      // Should return array with sensorMacAddress and stats only
      const expectedResult = [
        {
          sensorMacAddress: mockSensorMac,
          stats: mockStats
        }
      ];
      expect(result).toEqual(expectedResult);
    });
  });

  // GET OUTLIERS BY NETWORK
  describe("getOutliersByNetwork", () => {

    // Retrieves outliers for all sensors in a network
    it("retrieves outliers for all sensors in network: repository and controller integration", async () => {
      (validationService.checkNetworkExistence as jest.Mock).mockResolvedValue(undefined);
      mockSuccessfulRepository();

      (computeStats as jest.Mock).mockReturnValue(mockStats);
      (mapMeasurementsDAOToDTO as jest.Mock).mockReturnValue(mockMappedWithOutliers);

      const result = await measurementsController.getOutliersByNetwork(
        mockNetworkCode, dateRange.startDate, dateRange.endDate
      );

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith(mockNetworkCode);

      const expectedResult = [
        {
          sensorMacAddress: mockSensorMac,
          stats: mockStats,
          measurements: [
            { createdAt: "2025-02-18T16:30:00Z", value: 30.5, isOutlier: true }
          ]
        }
      ];
      expect(result).toEqual(expectedResult);
    });
  });
});