import * as measurementsController from "@controllers/measurementsController";
import { MeasurementsRepository } from "@repositories/MeasurementsRepository";
import { NetworkRepository } from "@repositories/NetworkRepository";
import * as validationService from "@services/validationService";
import { GatewayDAO } from "@models/dao/GatewayDAO";
import { MeasurementDAO } from "@models/dao/MeasurementDAO";
import { MeasurementsDAO } from "@models/dao/MeasurementsDAO";
import { SensorDAO } from "@models/dao/SensorDAO";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import { NotFoundError } from "@models/errors/NotFoundError";

jest.mock("@repositories/MeasurementsRepository");
jest.mock("@repositories/NetworkRepository");
jest.mock("@services/validationService");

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

  // Setup relationships
  mockGatewayDAO.sensors = [mockSensorDAO];
  mockNetworkDAO.gateways = [mockGatewayDAO];

  const mockMeasurementDAOs: MeasurementDAO[] = [
    {
      measurementId: 1,
      value: 20.0, // Valore normale
      createdAt: "2025-02-18T15:30:00Z",
      measurements: undefined
    },
    {
      measurementId: 2,
      value: 21.0, // Valore normale
      createdAt: "2025-02-18T16:00:00Z",
      measurements: undefined
    },
    {
      measurementId: 3,
      value: 50.0, // Outlier 
      createdAt: "2025-02-18T16:30:00Z",
      measurements: undefined
    },
    {
      measurementId: 4,
      value: 22.0, // Valore normale
      createdAt: "2025-02-18T17:00:00Z",
      measurements: undefined
    }
  ];

  const mockMeasurementsDAO: MeasurementsDAO = {
    measurementsId: 1,
    sensor: mockSensorDAO,
    singleMeasurements: mockMeasurementDAOs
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
    
    (NetworkRepository as jest.Mock).mockImplementation(() => ({
      getNetworkByCode: jest.fn().mockResolvedValue(mockNetworkDAO)
    }));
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
    it("get measurements by sensor", async () => {
      mockSuccessfulValidation();
      mockSuccessfulRepository();

      const result = await measurementsController.getMeasurementsBySensor(
        mockNetworkCode, mockGatewayMac, mockSensorMac, dateRange.startDate, dateRange.endDate
      );

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith(mockNetworkCode);
      expect(validationService.checkGatewayExistence).toHaveBeenCalledWith(mockNetworkCode, mockGatewayMac);
      
      expect(result).toHaveProperty('sensorMacAddress', mockSensorMac);
      expect(result).toHaveProperty('stats');
      expect(result).toHaveProperty('measurements');
      expect(Array.isArray(result.measurements)).toBe(true);
      expect(result.measurements).toHaveLength(4);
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

      const result = await measurementsController.getStatsBySensor(
        mockNetworkCode, mockGatewayMac, mockSensorMac, dateRange.startDate, dateRange.endDate
      );

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith(mockNetworkCode);
      expect(validationService.checkGatewayExistence).toHaveBeenCalledWith(mockNetworkCode, mockGatewayMac);

      expect(result).toHaveProperty('mean');
      expect(result).toHaveProperty('variance');
      expect(result).toHaveProperty('upperThreshold');
      expect(result).toHaveProperty('lowerThreshold');
      expect(result).toHaveProperty('startDate');
      expect(result).toHaveProperty('endDate');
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
    });

  });

  // GET OUTLIERS BY SENSOR
  describe("getOutliersBySensor", () => {

    // Retrieves outliers for a specific sensor
    it("retrieves only outlier measurements", async () => {
      mockSuccessfulValidation();
      mockSuccessfulRepository();

      const result = await measurementsController.getOutliersBySensor(
        mockNetworkCode, mockGatewayMac, mockSensorMac, dateRange.startDate, dateRange.endDate
      );

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith(mockNetworkCode);
      expect(validationService.checkGatewayExistence).toHaveBeenCalledWith(mockNetworkCode, mockGatewayMac);

      expect(result).toHaveProperty('sensorMacAddress', mockSensorMac);
      expect(result).toHaveProperty('stats');
      expect(result).toHaveProperty('measurements');
      expect(Array.isArray(result.measurements)).toBe(true);
      
      result.measurements.forEach((measurement: any) => {
        expect(measurement.isOutlier).toBe(true);
      });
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
    });
  });

  // GET MEASUREMENTS BY NETWORK
  describe("getMeasurementsByNetwork", () => {

    // Retrieves measurements for all sensors in a network
    it("retrieves measurements for all sensors in network", async () => {
      (validationService.checkNetworkExistence as jest.Mock).mockResolvedValue(undefined);
      mockSuccessfulRepository();

      const result = await measurementsController.getMeasurementsByNetwork(
        mockNetworkCode, dateRange.startDate, dateRange.endDate
      );

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith(mockNetworkCode);
      
      expect(Array.isArray(result)).toBe(true);
      expect(result).toHaveLength(1);
      expect(result[0]).toHaveProperty('sensorMacAddress', mockSensorMac);
      expect(result[0]).toHaveProperty('stats');
      expect(result[0]).toHaveProperty('measurements');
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
    });

    it("retrieves measurements filtered by sensor MAC addresses", async () => {
      (validationService.checkNetworkExistence as jest.Mock).mockResolvedValue(undefined);
      mockSuccessfulRepository();

      // Passa un array di MAC address per attivare il filtro
      const sensorMacsToFilter = [mockSensorMac];

      const result = await measurementsController.getMeasurementsByNetwork(
        mockNetworkCode, 
        dateRange.startDate, 
        dateRange.endDate,
        sensorMacsToFilter
      );

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith(mockNetworkCode);
      
      expect(Array.isArray(result)).toBe(true);
      expect(result).toHaveLength(1);
      expect(result[0]).toHaveProperty('sensorMacAddress', mockSensorMac);
      expect(result[0]).toHaveProperty('stats');
      expect(result[0]).toHaveProperty('measurements');
    });

    // Test per coprire le righe 76-81 di utils.ts
    it("retrieves measurements filtered by sensor MAC addresses as comma-separated string", async () => {
      (validationService.checkNetworkExistence as jest.Mock).mockResolvedValue(undefined);
      mockSuccessfulRepository();

      // Stringa invece di array
      const sensorMacsAsString = "71:B1:CE:01:C6:A9,AA:BB:CC:DD:EE:FF";

      const result = await measurementsController.getMeasurementsByNetwork(
        mockNetworkCode, 
        dateRange.startDate, 
        dateRange.endDate,
        sensorMacsAsString as any //Stringa invece di array
      );

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith(mockNetworkCode);
      
      expect(Array.isArray(result)).toBe(true);
      expect(result).toHaveLength(1);
      expect(result[0]).toHaveProperty('sensorMacAddress', mockSensorMac);
    });

    // Test per coprire la riga 69 di utils.ts
    it("handles array with mixed types (string and non-string elements)", async () => {
      (validationService.checkNetworkExistence as jest.Mock).mockResolvedValue(undefined);
      mockSuccessfulRepository();

      // Array misto
      const mixedArray = [
        mockSensorMac,       
        null
      ];

      const result = await measurementsController.getMeasurementsByNetwork(
        mockNetworkCode, 
        dateRange.startDate, 
        dateRange.endDate,
        mixedArray as any 
      );

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith(mockNetworkCode);
      
      expect(Array.isArray(result)).toBe(true);
      expect(result).toHaveLength(1);
      expect(result[0]).toHaveProperty('sensorMacAddress', mockSensorMac);
    });
  });

  // GET STATS BY NETWORK
  describe("getStatsByNetwork", () => {

    // Retrieves statistics for all sensors in a network
    it("retrieves statistics for all sensors in network: repository and controller integration", async () => {
      (validationService.checkNetworkExistence as jest.Mock).mockResolvedValue(undefined);
      mockSuccessfulRepository();

      const result = await measurementsController.getStatsByNetwork(
        mockNetworkCode, dateRange.startDate, dateRange.endDate
      );

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith(mockNetworkCode);

      expect(Array.isArray(result)).toBe(true);
      expect(result).toHaveLength(1);
      expect(result[0]).toHaveProperty('sensorMacAddress', mockSensorMac);
      expect(result[0]).toHaveProperty('stats');
      expect(result[0]).not.toHaveProperty('measurements'); // Solo stats, non measurements
    });

    it("retrieves stats filtered by sensor MAC addresses", async () => {
      (validationService.checkNetworkExistence as jest.Mock).mockResolvedValue(undefined);
      mockSuccessfulRepository();

      // Passa un array di MAC address per attivare il filtro
      const sensorMacsToFilter = [mockSensorMac];

      const result = await measurementsController.getStatsByNetwork(
        mockNetworkCode, 
        dateRange.startDate, 
        dateRange.endDate,
        sensorMacsToFilter 
      );

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith(mockNetworkCode);

      expect(Array.isArray(result)).toBe(true);
      expect(result).toHaveLength(1);
      expect(result[0]).toHaveProperty('sensorMacAddress', mockSensorMac);
      expect(result[0]).toHaveProperty('stats');
      expect(result[0]).not.toHaveProperty('measurements'); // Solo stats, non measurements
    });
  });

  // GET OUTLIERS BY NETWORK
  describe("getOutliersByNetwork", () => {

    // Retrieves outliers for all sensors in a network
    it("retrieves outliers for all sensors in network: repository and controller integration", async () => {
      (validationService.checkNetworkExistence as jest.Mock).mockResolvedValue(undefined);
      mockSuccessfulRepository();

      const result = await measurementsController.getOutliersByNetwork(
        mockNetworkCode, dateRange.startDate, dateRange.endDate
      );

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith(mockNetworkCode);

      expect(Array.isArray(result)).toBe(true);
      expect(result).toHaveLength(1);
      expect(result[0]).toHaveProperty('sensorMacAddress', mockSensorMac);
      expect(result[0]).toHaveProperty('stats');
      expect(result[0]).toHaveProperty('measurements');
      
      result[0].measurements.forEach((measurement: any) => {
        expect(measurement.isOutlier).toBe(true);
      });
    });

    it("retrieves outliers filtered by sensor MAC addresses", async () => {
    (validationService.checkNetworkExistence as jest.Mock).mockResolvedValue(undefined);
    mockSuccessfulRepository();

    // Passa un array di MAC address per attivare il filtro
    const sensorMacsToFilter = [mockSensorMac];

    const result = await measurementsController.getOutliersByNetwork(
      mockNetworkCode, 
      dateRange.startDate, 
      dateRange.endDate,
      sensorMacsToFilter 
    );

    expect(validationService.checkNetworkExistence).toHaveBeenCalledWith(mockNetworkCode);

    expect(Array.isArray(result)).toBe(true);
    expect(result).toHaveLength(1);
    expect(result[0]).toHaveProperty('sensorMacAddress', mockSensorMac);
    expect(result[0]).toHaveProperty('stats');
    expect(result[0]).toHaveProperty('measurements');
    
    result[0].measurements.forEach((measurement: any) => {
      expect(measurement.isOutlier).toBe(true);
    });
  });
  });
});