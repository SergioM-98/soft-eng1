import * as gatewayController from "@controllers/gatewayController";
import { GatewayDAO } from "@dao/GatewayDAO";
import { NotFoundError } from "@models/errors/NotFoundError";
import { GatewayRepository } from "@repositories/GatewayRepository";
import { NetworkRepository } from "@repositories/NetworkRepository";

jest.mock("@repositories/GatewayRepository");
jest.mock("@repositories/NetworkRepository");

beforeEach(() => {
    jest.clearAllMocks();
});

describe("GatewayController integration", () => {
    it("get gateway by mac address: mapperService integration, validationService integration", async () => {
        const fakeGatewayDAO: GatewayDAO = {
            macAddress: "00:00:00:00:00:01",
            name: "Test Gateway",
            description: "Test Description",
            sensors: [
                {
                    macAddress: "00:00:00:00:00:02",
                    name: "Sensor 1",
                    description: "Sensor 1 Description",
                    variable: "temperature",
                    unit: "Celsius",
                    gateway: {
                        macAddress: "00:00:00:00:00:01",} as any,
                },
            ],
            network: {
                code: "testNetwork",
                name: "Test Network",
                description: "Test Network Description",
                gateways: [],
            },
        };

        const expectedDTO = {
            macAddress: fakeGatewayDAO.macAddress,
            name: fakeGatewayDAO.name,
            description: fakeGatewayDAO.description,
            sensors: [{
                    macAddress: "00:00:00:00:00:02",
                    name: "Sensor 1",
                    description: "Sensor 1 Description",
                    variable: "temperature",
                    unit: "Celsius",
                },],
        };

        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            getGatewayByMacAddress: jest.fn().mockResolvedValue(fakeGatewayDAO),
        }));
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue(fakeGatewayDAO.network),
        }));
        const result = await gatewayController.getGatewayByMacAddress("testNetwork", "00:00:00:00:00:01");

        expect(result).toEqual(expectedDTO);
    });
    it("get all gateways: mapperService integration, validationService integration", async () => {
    const fakeGatewayDAO1: GatewayDAO = {
        macAddress: "00:00:00:00:00:01",
        name: "Test Gateway 1",
        description: "Test Description 1",
        sensors: [
            {
                macAddress: "00:00:00:00:00:02",
                name: "Sensor 1",
                description: "Sensor 1 Description",
                variable: "temperature",
                unit: "Celsius",
                gateway: { macAddress: "00:00:00:00:00:01" } as any,
            },
        ],
        network: {
            code: "testNetwork",
            name: "Test Network",
            description: "Test Network Description",
            gateways: [],
        },
    };

    const fakeGatewayDAO2: GatewayDAO = {
        macAddress: "00:00:00:00:00:03",
        name: "Test Gateway 2",
        description: "Test Description 2",
        sensors: [
            {
                macAddress: "00:00:00:00:00:04",
                name: "Sensor 2",
                description: "Sensor 2 Description",
                variable: "humidity",
                unit: "%",
                gateway: { macAddress: "00:00:00:00:00:03" } as any,
            },
        ],
        network: {
            code: "testNetwork",
            name: "Test Network",
            description: "Test Network Description",
            gateways: [],
        },
    };

    const expectedDTO = [
        {
            macAddress: fakeGatewayDAO1.macAddress,
            name: fakeGatewayDAO1.name,
            description: fakeGatewayDAO1.description,
            sensors: [{
                macAddress: "00:00:00:00:00:02",
                name: "Sensor 1",
                description: "Sensor 1 Description",
                variable: "temperature",
                unit: "Celsius"
            }],
        },
        {
            macAddress: fakeGatewayDAO2.macAddress,
            name: fakeGatewayDAO2.name,
            description: fakeGatewayDAO2.description,
            sensors: [{
                macAddress: "00:00:00:00:00:04",
                name: "Sensor 2",
                description: "Sensor 2 Description",
                variable: "humidity",
                unit: "%"
            }],
        }
    ];

    (GatewayRepository as jest.Mock).mockImplementation(() => ({
        getAllGateways: jest.fn().mockResolvedValue([fakeGatewayDAO1, fakeGatewayDAO2]),
    }));
    (NetworkRepository as jest.Mock).mockImplementation(() => ({
        getNetworkByCode: jest.fn().mockResolvedValue(fakeGatewayDAO1.network),
    }));
    const result = await gatewayController.getAllGateways("testNetwork");

    expect(result).toEqual(expectedDTO);
    });
    it("create gateway: validationService integration", async () => {
        const fakeGatewayDTO = {
            macAddress: "00:00:00:00:00:01",
            name: "Test Gateway",
            description: "Test Description",
        };

        const mockCreateGateway = jest.fn().mockResolvedValue(undefined);
        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            createGateway: mockCreateGateway,
        }));
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue({ code: "testNetwork" }),
        }));

        await gatewayController.createGateway("testNetwork", fakeGatewayDTO);

        expect(mockCreateGateway).toHaveBeenCalledWith(
            "testNetwork",
            fakeGatewayDTO.macAddress,
            fakeGatewayDTO.name,
            fakeGatewayDTO.description
        );
    });
    it("update gateway: validationService integration", async () => {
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
            getNetworkByCode: jest.fn().mockResolvedValue({ code: "testNetwork" }),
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
    it("delete gateway: validationService integration", async () => {
        const mockDeleteGateway = jest.fn().mockResolvedValue(undefined);
        (GatewayRepository as jest.Mock).mockImplementation(() => ({
            deleteGateway: mockDeleteGateway,
        }));
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockResolvedValue({ code: "testNetwork" }),
        }));

        await gatewayController.deleteGateway("testNetwork", "00:00:00:00:00:01");

        expect(mockDeleteGateway).toHaveBeenCalledWith("testNetwork", "00:00:00:00:00:01");
    });
    it("should throw error if network does not exist (getGatewayByMacAddress)", async () => {
    // Mock NetworkRepository to return an error (network not found)
    (NetworkRepository as jest.Mock).mockImplementation(() => ({
        getNetworkByCode: jest.fn().mockRejectedValue(NotFoundError),
    }));
    // GatewayRepository non serve essere mockato perché la validazione fallisce prima

    await expect(
        gatewayController.getGatewayByMacAddress("notExistingNetwork", "00:00:00:00:00:01")
    ).rejects.toThrow();
});

it("should throw error if network does not exist (getAllGateways)", async () => {
    (NetworkRepository as jest.Mock).mockImplementation(() => ({
        getNetworkByCode: jest.fn().mockRejectedValue(NotFoundError),
    }));

    await expect(
        gatewayController.getAllGateways("notExistingNetwork")
    ).rejects.toThrow();
});

it("should throw error if network does not exist (createGateway)", async () => {
    (NetworkRepository as jest.Mock).mockImplementation(() => ({
        getNetworkByCode: jest.fn().mockRejectedValue(NotFoundError),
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

it("should throw error if network does not exist (updateGateway)", async () => {
    (NetworkRepository as jest.Mock).mockImplementation(() => ({
        getNetworkByCode: jest.fn().mockRejectedValue(NotFoundError),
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

it("should throw error if network does not exist (deleteGateway)", async () => {
    (NetworkRepository as jest.Mock).mockImplementation(() => ({
        getNetworkByCode: jest.fn().mockRejectedValue(NotFoundError),
    }));

    await expect(
        gatewayController.deleteGateway("notExistingNetwork", "00:00:00:00:00:01")
    ).rejects.toThrow();
});
});
