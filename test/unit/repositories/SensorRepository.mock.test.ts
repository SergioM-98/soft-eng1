import { SensorRepository } from "@repositories/SensorRepository";
import { SensorDAO } from "@models/dao/SensorDAO";
import { NotFoundError } from "@models/errors/NotFoundError";
import { ConflictError } from "@models/errors/ConflictError";
import {BadRequest} from "@models/errors/BadRequestError";
import { relative } from "path";

const mockFind = jest.fn();
const mockSave = jest.fn();
const mockRemove = jest.fn();
const mockUpdate = jest.fn();

jest.mock("@database", () => ({
    AppDataSource: {
        getRepository: () => ({
            find: mockFind,
            save: mockSave,
            remove: mockRemove,
            update: mockUpdate
        }),
    },
}));

describe("SensorRepository: mocked database", () => {

    const repo = new SensorRepository();

    beforeEach(() => {
        jest.clearAllMocks();
    });

    const mockGatewayMac = "AA:BB:CC:DD:EE:FF";
    const mockNetworkCode = "NET01";

    const mockSensor: SensorDAO = {
        macAddress: "11:22:33:44:55:66",
        name: "Test Sensor",
        description: "Test Description",
        variable: "temperature",
        unit: "°C",
        gateway: {
            macAddress: mockGatewayMac,
            name: "Test Gateway",
            description: "Test Gateway Description",
            sensors: [],
            network: {
                code: mockNetworkCode,
                name: "Test Network",
                description: "Test Network Description",
                gateways: []
            }
        },
        measurements: []
    };

    // CREATE SENSOR
    describe("createSensor", () => {
        
        it("create a new sensor", async () => {
            mockFind.mockResolvedValue([]);
            mockSave.mockResolvedValue(mockSensor);

            const result = await repo.createSensor(
                mockSensor.name,
                mockSensor.macAddress,
                mockSensor.description,
                mockSensor.variable,
                mockSensor.unit,
                mockSensor.gateway.macAddress 
            );

            expect(result).toEqual(mockSensor);   
            expect(result.name).toBe(mockSensor.name);
            expect(result.macAddress).toBe(mockSensor.macAddress);
            expect(result.description).toBe(mockSensor.description);
            expect(result.variable).toBe(mockSensor.variable);
            expect(result.unit).toBe(mockSensor.unit);
            expect(result.gateway).toBe(mockSensor.gateway);
            expect(mockSave).toHaveBeenCalledWith({
                name: mockSensor.name,
                macAddress: mockSensor.macAddress,
                description: mockSensor.description,
                variable: mockSensor.variable,
                unit: mockSensor.unit,
                gateway: { macAddress: mockGatewayMac }
            });
            
        });

       it("create sensor: BadRequestError", async () => {
            mockFind.mockResolvedValue([]);

            await expect(
                repo.createSensor(
                    mockSensor.name,
                    null,
                    mockSensor.description,
                    mockSensor.variable,
                    mockSensor.unit,
                    mockGatewayMac
                )
            ).rejects.toThrow(BadRequest);
        });

        it("create sensor: ConflictError", async () => {
            const existingSensor = new SensorDAO();
            existingSensor.macAddress = mockSensor.macAddress;
            existingSensor.name = mockSensor.name;
            existingSensor.description = mockSensor.description;
            existingSensor.variable = mockSensor.variable;
            existingSensor.unit = mockSensor.unit;
            existingSensor.gateway = mockSensor.gateway;

            mockFind.mockResolvedValue([existingSensor]);

            await expect(
                repo.createSensor(
                    mockSensor.name,
                    mockSensor.macAddress,
                    mockSensor.description,
                    mockSensor.variable,
                    mockSensor.unit,
                    mockGatewayMac
                )
            ).rejects.toThrow(ConflictError);
        });
    });

    // GET ALL SENSORS
    describe("getAllSensors", () => {
        it("should return all sensors for a gateway", async () => {
            const mockSensor2 = new SensorDAO();
            mockSensor2.macAddress = "GG:HH:II:JJ:KK:LL";
            mockSensor2.name = "Test Sensor 2";
            mockSensor2.description = "Test Description 2";
            mockSensor2.variable = "humidity";
            mockSensor2.unit = "%";
            mockSensor2.gateway = mockSensor.gateway;

            mockFind.mockResolvedValue([mockSensor, mockSensor2]);

            const result = await repo.getAllSensors(mockNetworkCode, mockGatewayMac);

            expect(mockFind).toHaveBeenCalledWith({
                where: {
                    gateway: {
                        macAddress: mockGatewayMac,
                        network: { code: mockNetworkCode }
                    }
                },
                relations: { gateway: true }
            });
            expect(result.length).toBe(2);
            expect(result).toEqual([mockSensor, mockSensor2]);
        });
    });

    // GET SENSOR BY MAC ADDRESS
    describe("getSensorByMacAddress", () => {
        it("should return a sensor by MAC address", async () => {
            // Configurazione del mock per restituire un array contenente il sensore
            mockFind.mockResolvedValue([mockSensor]);

            const result = await repo.getSensorByMacAddress(mockSensor.macAddress, mockGatewayMac);

            // Verifica dei parametri corretti
            expect(mockFind).toHaveBeenCalledWith({
                where: { 
                    macAddress: mockSensor.macAddress,
                    gateway: { macAddress: mockGatewayMac }
                },
                relations: { gateway: true }
            });

            expect(result).toEqual(mockSensor);
        });

        it("should throw NotFoundError when sensor does not exist", async () => {
            // Nessun sensore trovato
            mockFind.mockResolvedValue([]);

            await expect(
                repo.getSensorByMacAddress("non-existing-mac", mockGatewayMac)
            ).rejects.toThrow(NotFoundError);

            // Verifica che il metodo find sia stato chiamato con i parametri corretti
            expect(mockFind).toHaveBeenCalledWith({
                where: { 
                    macAddress: "non-existing-mac",
                    gateway: { macAddress: mockGatewayMac }
                },
                relations: { gateway: true }
            });
        });
        
        it("should handle multiple sensors with same MAC but different gateways", async () => {
            // Creazione di un sensore con lo stesso MAC ma gateway diverso
            const otherGatewayMac = "ZZ:YY:XX:WW:VV:UU";
            const sensorWithDifferentGateway: SensorDAO = {
                ...mockSensor,
                gateway: {
                    macAddress: otherGatewayMac,
                    name: "Other Gateway",
                    description: "Other Gateway Description",
                    sensors: [],
                    network: mockSensor.gateway.network
                }
            };
            
            // Array vuoto per simulare che il sensore 
            // esiste ma con un gateway diverso
            mockFind.mockResolvedValue([]);
            
            // Verifica che la ricerca con il gateway errato lanci NotFoundError
            await expect(
                repo.getSensorByMacAddress(mockSensor.macAddress, otherGatewayMac)
            ).rejects.toThrow(NotFoundError);
            
            // Ricerca con il gateway corretto
            mockFind.mockResolvedValue([mockSensor]);
            const result = await repo.getSensorByMacAddress(mockSensor.macAddress, mockGatewayMac);
            expect(result).toEqual(mockSensor);
        });
    });
    
    // UPDATE SENSOR
    describe("updateSensor", () => {
          it("should update a sensor's properties", async () => {
            const originalMacAddress = mockSensor.macAddress;
            const newMacAddress = "AA:BB:CC:NEW:MAC:01";
            const newName = "Updated Sensor Name";
            const newDescription = "Updated Description";
            const newVariable = "humidity";
            const newUnit = "%";
            
            // Sensore aggiornato che dovrebbe essere restituito
            const updatedSensor = {
                ...mockSensor,
                macAddress: newMacAddress,
                name: newName,
                description: newDescription,
                variable: newVariable,
                unit: newUnit
            };
            
            // Recupero del sensore esistente e controlli
            mockFind.mockResolvedValueOnce([mockSensor])    // Controllo se esiste il sensore originale
                    .mockResolvedValueOnce([])              // Verifica conflitti di MAC
                    .mockResolvedValueOnce([updatedSensor]); // Sensore aggiornato
            
            mockUpdate.mockResolvedValue({affected: 1}); // Aggiornamento del sensore
            
            const result = await repo.updateSensor(
                originalMacAddress,
                newMacAddress,
                newName,
                newDescription,
                newVariable,
                newUnit,
                mockGatewayMac
            );            
            
            expect(mockUpdate).toHaveBeenCalledWith(originalMacAddress, {
                macAddress: newMacAddress, 
                name: newName, 
                description: newDescription, 
                variable: newVariable, 
                unit: newUnit 
            });

            expect(result).toEqual(updatedSensor);
            expect(result.macAddress).toBe(newMacAddress);
            expect(result.name).toBe(newName);
            expect(result.description).toBe(newDescription);
            expect(result.variable).toBe(newVariable);
            expect(result.unit).toBe(newUnit);
            expect(result.gateway.macAddress).toBe(mockGatewayMac);
        });
        
        it("should throw NotFoundError when updating a non-existent sensor", async () => {
            // Sensore non esiste
            mockFind.mockResolvedValue([]);
            
            await expect(
                repo.updateSensor(
                    "non-existing-mac",
                    "new-mac",
                    "New Name",
                    "New Description",
                    "temperature",
                    "°C",
                    mockGatewayMac
                )
            ).rejects.toThrow(NotFoundError);
        });
        
        it("should throw ConflictError when new MAC address already exists", async () => {
        
            const existingSensor = {...mockSensor};
            const conflictingSensor = {...mockSensor, macAddress: "conflicting-mac"};
            
            mockFind.mockResolvedValueOnce([existingSensor])    // Controllo esistenza del sensore originale
                   .mockResolvedValueOnce([conflictingSensor]); // Verifica conflitti di MAC (trova un conflitto)
            
            await expect(
                repo.updateSensor(
                    mockSensor.macAddress,
                    conflictingSensor.macAddress, // MAC che genera conflitto
                    "New Name",
                    "New Description",
                    "temperature",
                    "°C",
                    mockGatewayMac
                )
            ).rejects.toThrow(ConflictError);
        });
        
        it("should keep original values when empty strings are provided", async () => {
    
            const originalSensor = {...mockSensor};
            
            mockFind.mockResolvedValueOnce([originalSensor])  // Controlla esistenza del sensore originale
                   .mockResolvedValueOnce([])                // Verifica conflitti di MAC
                   .mockResolvedValueOnce([originalSensor]); // Recupero il sensore aggiornato
                   
            mockUpdate.mockResolvedValue({affected: 1});
            
            const result = await repo.updateSensor(
                originalSensor.macAddress,
                "", // Stringa vuota per MAC
                "", // Stringa vuota per nome
                "", // Stringa vuota per descrizione
                "", // Stringa vuota per variabile
                "", // Stringa vuota per unità
                mockGatewayMac
            );
            
            // Verifico che il risultato mantenga i valori originali
            expect(result).toEqual(originalSensor);
            expect(result.macAddress).toBe(originalSensor.macAddress);
            expect(result.name).toBe(originalSensor.name);
            expect(result.description).toBe(originalSensor.description);
            expect(result.variable).toBe(originalSensor.variable);
            expect(result.unit).toBe(originalSensor.unit);
        });
    });
    
    // DELETE SENSOR
    describe("deleteSensor", () => {
        it("should delete a sensor", async () => {
        
            mockFind.mockResolvedValue([mockSensor]);
            mockRemove.mockResolvedValue({});
            
            await repo.deleteSensor(mockSensor.macAddress, mockGatewayMac);
            
            expect(mockFind).toHaveBeenCalledWith({
                where: { 
                    macAddress: mockSensor.macAddress,
                    gateway: { macAddress: mockGatewayMac }
                },
                relations: { gateway: true }
            });
            
            expect(mockRemove).toHaveBeenCalledWith(mockSensor);
        });
        
        it("should throw NotFoundError when deleting a non-existent sensor", async () => {
            // Sensore non esiste
            mockFind.mockResolvedValue([]);
            
            await expect(
                repo.deleteSensor("non-existing-mac", mockGatewayMac)
            ).rejects.toThrow(NotFoundError);
            
            // Verifica che il metodo remove non sia stato chiamato
            expect(mockRemove).not.toHaveBeenCalled();
        });
    });
});
