import { SensorRepository } from "@repositories/SensorRepository";
import { GatewayRepository } from "@repositories/GatewayRepository";
import { NetworkRepository } from "@repositories/NetworkRepository";
import { NotFoundError } from "@models/errors/NotFoundError";
import { ConflictError } from "@models/errors/ConflictError";
import { BadRequest } from "@models/errors/BadRequestError";
import {
    initializeTestDataSource,
    closeTestDataSource,
    TestDataSource
} from "@test/setup/test-datasource";
import { GatewayDAO } from "@models/dao/GatewayDAO";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import { SensorDAO } from "@models/dao/SensorDAO";

beforeAll(async () => {
    await initializeTestDataSource();
});

afterAll(async () => {
    await closeTestDataSource();
});


describe("SensorRepository: SQLite in-memory", () => {
    let sensorRepository = new SensorRepository();
    let gatewayRepository = new GatewayRepository();
    let networkRepository = new NetworkRepository();

    beforeEach(async () => {
        await TestDataSource.getRepository(SensorDAO).clear();
        await TestDataSource.getRepository(GatewayDAO).clear();
        await TestDataSource.getRepository(NetworkDAO).clear();

        await networkRepository.createNetwork("TEST-NET-CODE", "Test Network", "Test Network Description");
        await gatewayRepository.createGateway("TEST-NET-CODE", "TEST-GATE-MAC", "Test Gateway", "Test Gateway Description");
    
    });

    const testSensorMac = "TEST-SENSOR-MAC";
    const testSensorName = "Test Sensor";
    const testSensorDescription = "Test Sensor Description";
    const testVariable = "temperature";
    const testUnit = "°C";
    const testGatewayMac = "TEST-GATE-MAC";
    const testNetworkCode = "TEST-NET-CODE";

    // CREATE SENSOR
    describe("createSensor", () => {

        it("should create a new sensor", async () => {
            const sensor = await sensorRepository.createSensor(
                testSensorName,
                testSensorMac,
                testSensorDescription,
                testVariable,
                testUnit,
                testGatewayMac
            );

            expect(sensor).toMatchObject({
                macAddress: testSensorMac,
                name: testSensorName,
                description: testSensorDescription,
                variable: testVariable,
                unit: testUnit,
                gateway: { macAddress: testGatewayMac }
            });
        });

        it("should throw ConflictError if sensor already exists", async () => {
            await sensorRepository.createSensor(
                testSensorName,
                testSensorMac,
                testSensorDescription,
                testVariable,
                testUnit,
                testGatewayMac
            );

            await expect(
                sensorRepository.createSensor(
                    testSensorName,
                    testSensorMac,
                    testSensorDescription,
                    testVariable,
                    testUnit,
                    testGatewayMac
                )
            ).rejects.toThrow(ConflictError);
        });

        it("should throw BadRequestError if required fields are missing", async () => {
            await expect(
                sensorRepository.createSensor(
                    null,
                    testSensorMac,
                    testSensorDescription,
                    testVariable,
                    testUnit,
                    testGatewayMac
                )
            ).rejects.toThrow(BadRequest);
        });
    });

    // GET SENSOR BY MAC ADDRESS
    describe("getSensorByMacAddress", () => {

        it("should get a sensor by MAC address", async () => {
            
            await sensorRepository.createSensor(
                testSensorName,
                testSensorMac,
                testSensorDescription,
                testVariable,
                testUnit,
                testGatewayMac
            );

            const sensor = await sensorRepository.getSensorByMacAddress(testSensorMac, testGatewayMac);

            expect(sensor).toBeDefined();
            expect(sensor.macAddress).toBe(testSensorMac);
            expect(sensor.gateway.macAddress).toBe(testGatewayMac);
        });

        it("should throw NotFoundError if sensor does not exist", async () => {
            await expect(
                sensorRepository.getSensorByMacAddress(testSensorMac, testGatewayMac)
            ).rejects.toThrow(NotFoundError);
        });
    });

    describe("getAllSensors", () => {
    
        it("should get all sensors for a gateway", async () => {
        
            await sensorRepository.createSensor(
                testSensorName,
                testSensorMac,
                testSensorDescription,
                testVariable,
                testUnit,
                testGatewayMac
            );

            const sensors = await sensorRepository.getAllSensors(testNetworkCode, testGatewayMac);

            expect(sensors.length).toBeGreaterThan(0);
            expect(sensors[0].macAddress).toBe(testSensorMac);
            expect(sensors[0]).toMatchObject({
                macAddress: testSensorMac,
                name: testSensorName,
                description: testSensorDescription,
                variable: testVariable,
                unit: testUnit,
                gateway: { macAddress: testGatewayMac }
            });
        });

        it("should return an empty array if no sensors exist", async () => {
            const sensors = await sensorRepository.getAllSensors(testNetworkCode, testGatewayMac);
            expect(sensors.length).toBe(0);
        });
    });

    describe("updateSensor", () => {
        it("should update a sensor", async () => {
            
            await sensorRepository.createSensor(
                testSensorName,
                testSensorMac,
                testSensorDescription,
                testVariable,
                testUnit,
                testGatewayMac
            );

            const newMac = "NEW-SENSOR-MAC";
            const newName = "Updated Sensor";
            const newDescription = "Updated Description";

            const updated = await sensorRepository.updateSensor(
                testSensorMac,
                newMac,
                newName,
                newDescription,
                testVariable,
                testUnit,
                testGatewayMac
            );

            expect(updated.macAddress).toBe(newMac);
            expect(updated.name).toBe(newName);
            expect(updated.description).toBe(newDescription);
        });

        it("should throw NotFoundError if sensor does not exist", async () => {
            await expect(
                sensorRepository.updateSensor(
                    testSensorMac,
                    "NEW-SENSOR-MAC",
                    "Updated Sensor",
                    "Updated Description",
                    testVariable,
                    testUnit,
                    testGatewayMac
                )
            ).rejects.toThrow(NotFoundError);
        });

        it("should throw ConflictError if new MAC address already exists", async () => {
            await sensorRepository.createSensor(
                testSensorName,
                testSensorMac,
                testSensorDescription,
                testVariable,
                testUnit,
                testGatewayMac
            );

            await sensorRepository.createSensor(
                "Another Sensor",
                "ANOTHER-SENSOR-MAC",
                "Another Sensor Description",
                testVariable,
                testUnit,
                testGatewayMac
            );

            await expect(
                sensorRepository.updateSensor(
                    testSensorMac,
                    "ANOTHER-SENSOR-MAC",
                    "Updated Sensor",
                    "Updated Description",
                    testVariable,
                    testUnit,
                    testGatewayMac
                )
            ).rejects.toThrow(ConflictError);
        });

        it("should throw BadRequestError if required fields are missing", async () => {
            await expect(
                sensorRepository.updateSensor(
                    testSensorMac,
                    null,
                    testSensorName,
                    testSensorDescription,
                    testVariable,
                    testUnit,
                    testGatewayMac
                )
            ).rejects.toThrow(BadRequest);
        });

        it("should keep the original properties if not updated", async () => {
            await sensorRepository.createSensor(
                testSensorName,
                testSensorMac,
                testSensorDescription,
                testVariable,
                testUnit,
                testGatewayMac
            );

            const updated = await sensorRepository.updateSensor(
                testSensorMac,
                "",
                "",
                "",
                "",
                "",
                testGatewayMac
            );

            expect(updated.macAddress).toBe(testSensorMac);
            expect(updated.name).toBe(testSensorName);
            expect(updated.description).toBe(testSensorDescription);
        });
    });

    describe("deleteSensor", () => {
        it("should delete a sensor", async () => {
            
            await sensorRepository.createSensor(
                testSensorName,
                testSensorMac,
                testSensorDescription,
                testVariable,
                testUnit,
                testGatewayMac
            );

            await sensorRepository.deleteSensor(testSensorMac, testGatewayMac);

            await expect(
                sensorRepository.getSensorByMacAddress(testSensorMac, testGatewayMac)
            ).rejects.toThrow(NotFoundError);
        });
    });
});
