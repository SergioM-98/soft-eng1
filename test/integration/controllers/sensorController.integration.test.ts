import * as sensorController from "@controllers/sensorController";
import { SensorDAO } from "@models/dao/SensorDAO";
import { Sensor as testSensorDto } from "@models/dto/Sensor";
import { SensorRepository } from "@repositories/SensorRepository";
import { GatewayRepository } from "@repositories/GatewayRepository";
import { NetworkRepository } from "@repositories/NetworkRepository";
import { GatewayDAO } from "@models/dao/GatewayDAO";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import * as mapperService from "@services/mapperService";
import * as validationService from "@services/validationService";
import { NotFoundError } from "@models/errors/NotFoundError";
import { Not, Repository } from "typeorm";

jest.mock("@services/validationService");

// Mock dei servizi del repository
jest.mock("@repositories/SensorRepository");

const testSensorMac = "TEST-SENSOR-MAC";
const testSensorName = "Test Sensor Controller";
const testSensorDescription = "Test Sensor Description for Controller";
const testVariable = "humidity";
const testUnit = "%";

const testNetworkDAO: NetworkDAO = {
  code: "TEST-NET-CODE",
  name: "Test Network Name",
  description: "Test Network Description",
  gateways: []
}

const testGatewayDAO: GatewayDAO = {
  macAddress: "TEST-SENSOR-MAC",
  name: "Test Gateway Name",
  description: "Test Gateway Description",
  sensors: [],
  network: testNetworkDAO
}

const testSensorDao: SensorDAO = {
  macAddress: testSensorMac,
  name: testSensorName,
  description: testSensorDescription,
  variable: testVariable,
  unit: testUnit,
  gateway: testGatewayDAO,
  measurements: []
};

jest.spyOn(validationService, "checkNetworkExistence").mockImplementation(() => {
  return Promise.resolve();
});

jest.spyOn(validationService, "checkGatewayExistence").mockImplementation(() => {
  return Promise.resolve();
});

jest.spyOn(SensorRepository.prototype, "createSensor").mockImplementation(() => {
  return Promise.resolve(testSensorDao);
});

jest.spyOn(SensorRepository.prototype, "getSensorByMacAddress").mockImplementation(() => {
  return Promise.resolve(testSensorDao);
});

jest.spyOn(SensorRepository.prototype, "getAllSensors").mockImplementation(() => {
  return Promise.resolve([testSensorDao]);
});

jest.spyOn(SensorRepository.prototype, "updateSensor").mockImplementation(() => {
  return Promise.resolve(testSensorDao);
});

jest.spyOn(SensorRepository.prototype, "deleteSensor").mockImplementation(() => {
  return Promise.resolve();
});

jest.spyOn(mapperService, "mapSensorDAOToDTO").mockImplementation((sensorDAO: SensorDAO) => {
  return {
    macAddress: testSensorDao.macAddress,
    name: testSensorDao.name,
    description: testSensorDao.description,
    variable: testSensorDao.variable,
    unit: testSensorDao.unit
  };
});

describe("SensorController Integration Tests", () => {

  const sensorRepository = new SensorRepository();

  const testSensorDto: testSensorDto = {
    macAddress: testSensorMac,
    name: testSensorName,
    description: testSensorDescription,
    variable: testVariable,
    unit: testUnit
  };
  const testGatewayMac = testGatewayDAO.macAddress;
  const testNetworkCode = testNetworkDAO.code;

  beforeEach(() => {
    jest.clearAllMocks();
    (validationService.checkGatewayExistence as jest.Mock).mockResolvedValue(undefined);
    (validationService.checkNetworkExistence as jest.Mock).mockResolvedValue(undefined);
  });

  // CREATE SENSOR
  describe("createSensor", () => {

    it("should create a sensor", async () => {

      await sensorController.createSensor(testSensorDto, testGatewayMac, testNetworkCode);
      const result = await sensorController.getSensor(testSensorMac, testGatewayMac, testNetworkCode);

      expect(result).toEqual(testSensorDto);
      expect(SensorRepository.prototype.createSensor).toHaveBeenCalledWith(
        testSensorDto.name,
        testSensorDto.macAddress,
        testSensorDto.description,
        testSensorDto.variable,
        testSensorDto.unit,
        testGatewayMac
      );
    });

    it("should trow NotFound error if network does not exist", async () => {
      (validationService.checkNetworkExistence as jest.Mock).mockRejectedValue(new NotFoundError("Network with code 'INVALID-NETWORK-CODE' not found"));

      await expect(sensorController.createSensor(testSensorDto, testGatewayMac, "INVALID-NETWORK-CODE"))
        .rejects
        .toThrow(NotFoundError);

      expect(validationService.checkNetworkExistence).toHaveBeenCalledWith("INVALID-NETWORK-CODE");
    });

    it("should trow NotFound error if gateway does not exist", async () => {
      (validationService.checkGatewayExistence as jest.Mock).mockRejectedValue(new NotFoundError("Gateway with MAC address 'INVALID-GATEWAY-MAC' not found"));

      await expect(sensorController.createSensor(testSensorDto, "INVALID-GATEWAY-MAC", testNetworkCode))
        .rejects
        .toThrow(NotFoundError);

      expect(validationService.checkGatewayExistence).toHaveBeenCalledWith(testNetworkCode, "INVALID-GATEWAY-MAC");
    });
  });

  it("getAllSensors: should get all sensors", async () => {
      
    const firstSensor: testSensorDto = {
      macAddress: testSensorMac,
      name: testSensorName,
      description: testSensorDescription,
      variable: testVariable,
      unit: testUnit
    };

    await sensorController.createSensor(firstSensor, testGatewayMac, testNetworkCode);

    const sensors = await sensorController.getAllSensors(testNetworkCode, testGatewayMac);

    expect(sensors).toEqual([firstSensor]);
    expect(sensors.length).toBe(1);
    expect(sensors[0].macAddress).toBe(firstSensor.macAddress);
    expect(SensorRepository.prototype.getAllSensors).toHaveBeenCalledWith(testNetworkCode, testGatewayMac);
  });

  it("getSensor: should get a specific sensor", async () => {

    await sensorController.createSensor(testSensorDto, testGatewayMac, testNetworkCode);

    const sensor = await sensorController.getSensor(testSensorMac, testGatewayMac, testNetworkCode);

    expect(sensor).toEqual(testSensorDto);
    expect(sensor.macAddress).toBe(testSensorMac);
    expect(sensor.name).toBe(testSensorName);
    expect(SensorRepository.prototype.getSensorByMacAddress).toHaveBeenCalledWith(testSensorMac, testGatewayMac);
  });

  it("sensorUpdate: should update a sensor", async () => {

    await sensorController.createSensor(testSensorDto, testGatewayMac, testNetworkCode);

    // Updated testSensorDto
    const updatedSensorDto = {
      macAddress: "NEW-SENSOR-MAC",
      name: "Updated Sensor Name",
      description: "Updated Sensor Description",
      variable: "temperature",
      unit: "C"
    };

    const updatedSensorDao = testSensorDao;
    updatedSensorDao.macAddress = updatedSensorDto.macAddress;
    updatedSensorDao.name = updatedSensorDto.name;
    updatedSensorDao.description = updatedSensorDto.description;
    updatedSensorDao.variable = updatedSensorDto.variable;
    updatedSensorDao.unit = updatedSensorDto.unit;

    // Mock the repository method to return the updated sensor
    (SensorRepository.prototype.updateSensor as jest.Mock).mockResolvedValueOnce(updatedSensorDao);
    (SensorRepository.prototype.getSensorByMacAddress as jest.Mock).mockResolvedValueOnce(updatedSensorDao);

    await sensorController.updateSensor(testSensorMac, updatedSensorDto, testGatewayMac, testNetworkCode);

    // Get the updated sensor
    const updatedSensor = await sensorController.getSensor(updatedSensorDto.macAddress, testGatewayMac, testNetworkCode);

    expect(updatedSensor).toEqual(updatedSensorDto);
    expect(updatedSensor.macAddress).toBe(updatedSensorDto.macAddress);
    expect(SensorRepository.prototype.updateSensor).toHaveBeenCalledWith(
      testSensorMac,
      updatedSensorDto.macAddress,
      updatedSensorDto.name,
      updatedSensorDto.description,
      updatedSensorDto.variable,
      updatedSensorDto.unit,
      testGatewayMac
    );
  });

  it("should delete a sensor via controller", async () => {

    await sensorController.createSensor(testSensorDto, testGatewayMac, testNetworkCode);

    // Delete the sensor
    await sensorController.deleteSensor(testSensorMac, testGatewayMac, testNetworkCode);

    // Modify the mock to simulate deletion
    (SensorRepository.prototype.getSensorByMacAddress as jest.Mock).mockRejectedValue(new NotFoundError(`Sensor with macAddress ${testSensorMac} not found`));

    // Verify it was deleted
    expect(sensorController.getSensor(testSensorMac, testGatewayMac, testNetworkCode)).rejects.toThrow(NotFoundError);  
    expect(SensorRepository.prototype.deleteSensor).toHaveBeenCalledWith(testSensorMac, testGatewayMac);
  });
});
