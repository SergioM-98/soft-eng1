import * as gatewayController from "@controllers/gatewayController";
import { GatewayDAO } from "@dao/GatewayDAO";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import { NotFoundError } from "@models/errors/NotFoundError";
import { GatewayRepository } from "@repositories/GatewayRepository";
import { NetworkRepository } from "@repositories/NetworkRepository";

jest.mock("@repositories/GatewayRepository");
jest.mock("@repositories/NetworkRepository");

beforeEach(() => {
    jest.clearAllMocks();
});

describe("GatewayController integration", () => {

    it("get all Gateways integration: validationService, mapperService)", async () => {
        const fakeGatewayDAO: GatewayDAO = {
            macAddress: "00:00:00:00:00:01",
            name: "Test Gateway",
            description: "Test Description",
            sensors: [],
            network: { code: "testNetwork", name: "Test Network", description: "", gateways: [] }
        };
        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getAllGateways: jest.fn().mockResolvedValue([fakeGatewayDAO]),
        }));
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(fakeGatewayDAO.network),
        }));

        const result = await gatewayController.getAllGateways("testNetwork");
        expect(result[0].macAddress).toBe(fakeGatewayDAO.macAddress);
        expect(result[0].name).toBe(fakeGatewayDAO.name);
        expect(result[0].description).toBe(fakeGatewayDAO.description);
    });

    it("get all Gateways throws NotFoundError if Networks doens't exist, integration: validationService", async () => {
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockRejectedValue(new NotFoundError("Entity not found")),
        }));
        await expect(
            gatewayController.getAllGateways("notExistingNetwork")
        ).rejects.toThrow();
    });

    it("create Gateway integration: validationService", async () => {
        const fakeGatewayDAO: GatewayDAO = {
            macAddress: "00:00:00:00:00:01",
            name: "Test Gateway",
            description: "Test Description",
            sensors: [],
            network: { code: "testNetwork", name: "Test Network", description: "", gateways: [] }
        };
        const fakeGatewayDTO = {
            macAddress: "00:00:00:00:00:01",
            name: "Test Gateway",
            description: "Test Description",
        };
        const mockCreateGateway = jest.fn().mockResolvedValue(fakeGatewayDAO);
        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            createGateway: mockCreateGateway,
        }));
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(fakeGatewayDAO.network),
        }));

        await gatewayController.createGateway("testNetwork", fakeGatewayDTO);
        expect(mockCreateGateway).toHaveBeenCalledWith(
            "testNetwork",
            fakeGatewayDTO.macAddress,
            fakeGatewayDTO.name,
            fakeGatewayDTO.description
        );
    });

    it("create Gateway throws not found error if Network doesn't exist, integration: validationService", async () => {
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockRejectedValue(new NotFoundError("Entity not found")),
        }));
        const fakeGatewayDTO = {
            macAddress: "00:00:00:00:00:01",
            name: "Test Gateway",
            description: "Test Description",
        };
        await expect(
            gatewayController.createGateway("notExistingNetwork", fakeGatewayDTO)
        ).rejects.toThrow();
    });

    it("get Gateway by MacAddress, integration: validationService, mapperService", async () => {
        const fakeGatewayDAO: GatewayDAO = {
            macAddress: "00:00:00:00:00:01",
            name: "Test Gateway",
            description: "Test Description",
            sensors: [],
            network: { code: "testNetwork", name: "Test Network", description: "", gateways: [] }
        };
        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGatewayByMacAddress: jest.fn().mockResolvedValue(fakeGatewayDAO),
        }));
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(fakeGatewayDAO.network),
        }));

        const result = await gatewayController.getGatewayByMacAddress("testNetwork", "00:00:00:00:00:01");
        expect(result.macAddress).toBe(fakeGatewayDAO.macAddress);
        expect(result.name).toBe(fakeGatewayDAO.name);
        expect(result.description).toBe(fakeGatewayDAO.description);
        expect(result.sensors).toEqual(undefined);
    });

    it("getGatewayByMacAddress throws if checkNetworkExistence throws, integration: validationService", async () => {
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockRejectedValue(new NotFoundError("Entity not found")),
        }));
        await expect(
            gatewayController.getGatewayByMacAddress("notExistingNetwork", "00:00:00:00:00:01")
        ).rejects.toThrow();
    });

    it("update Gateway calls checkNetworkExistence and repository with correct params, integration: validationService", async () => {
        const fakeGatewayDAO: GatewayDAO = {
            macAddress: "00:00:00:00:00:02",
            name: "Test Gateway",
            description: "Test Description",
            sensors: [],
            network: { code: "testNetwork", name: "Test Network", description: "", gateways: [] }
        };
        const fakeGatewayDTO = {
            macAddress: "00:00:00:00:00:01",
            name: "Updated Gateway",
            description: "Updated Description",
        };
        
        const mockUpdateGateway = jest.fn().mockResolvedValue(undefined);
        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            updateGateway: mockUpdateGateway,
        }));
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(fakeGatewayDAO.network)
        }));

        await gatewayController.updateGateway("testNetwork", "00:00:00:00:00:02", fakeGatewayDTO);
        expect(mockUpdateGateway).toHaveBeenCalledWith(
            "testNetwork",
            "00:00:00:00:00:02",
            fakeGatewayDTO.macAddress,
            fakeGatewayDTO.name,
            fakeGatewayDTO.description
        );
    });


    it("update Gateway throws if checkNetworkExistence throws, integration: validationSerice", async () => {
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockRejectedValue(new NotFoundError("not found")),
        }));
        const fakeGatewayDTO = {
            macAddress: "00:00:00:00:00:01",
            name: "Updated Gateway",
            description: "Updated Description",
        };
        await expect(
            gatewayController.updateGateway("notExistingNetwork", "00:00:00:00:00:02", fakeGatewayDTO)
        ).rejects.toThrow();
    });

    it("deleteGateway calls checkNetworkExistence and repository with correct params, itegration: validationService", async () => {
        const fakeNetworkDAO: NetworkDAO = {
            code: "testNetwork",
            name: "Test Network",
            description: "Test Description",
            gateways: [],
        };
        const mockDeleteGateway = jest.fn().mockResolvedValue(undefined);
        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            deleteGateway: mockDeleteGateway,
        }));
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue({fakeNetworkDAO}),
        }));

        await gatewayController.deleteGateway("testNetwork", "00:00:00:00:00:01");
        expect(mockDeleteGateway).toHaveBeenCalledWith("testNetwork", "00:00:00:00:00:01");
    });

    it("deleteGateway throws if checkNetworkExistence throws, integration: validationService", async () => {
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockRejectedValue(new NotFoundError("entity not found")),
        }));
        await expect(
            gatewayController.deleteGateway("notExistingNetwork", "00:00:00:00:00:01")
        ).rejects.toThrow();
    });
});

