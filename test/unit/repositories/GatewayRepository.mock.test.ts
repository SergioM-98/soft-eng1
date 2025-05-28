import { GatewayRepository } from "@repositories/GatewayRepository";
import { GatewayDAO } from "@dao/GatewayDAO";
import { ConflictError } from "@models/errors/ConflictError";
import { NotFoundError } from "@models/errors/NotFoundError";
import { BadRequest } from "@models/errors/BadRequestError";
import { mock } from "node:test";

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
        })
    }
}));

describe("GatewayRepository: mocked database", () => {
    const repo = new GatewayRepository();

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("create gateway", async () => {
        mockFind.mockResolvedValue([]);

        const savedGateway = new GatewayDAO();
        savedGateway.macAddress = "00:11:22:33:44:55";
        savedGateway.name = "Gateway 1";
        savedGateway.description = "Description 1";
        savedGateway.network = { code: "networkCode" } as any;

        mockSave.mockResolvedValue(savedGateway);

        const result = await repo.createGateway("networkCode", "00:11:22:33:44:55", "Gateway 1", "Description 1");

        expect(result).toBeInstanceOf(GatewayDAO);
        expect(result.macAddress).toBe("00:11:22:33:44:55");
        expect(result.name).toBe("Gateway 1");
        expect(result.description).toBe("Description 1");
        expect(mockSave).toHaveBeenCalledWith({
            macAddress: "00:11:22:33:44:55",
            name: "Gateway 1",
            description: "Description 1",
            network: { code: "networkCode" }
        });
    });

    it("create gateway: conflict", async () => {
        const existingGateway = new GatewayDAO();
        existingGateway.macAddress = "00:11:22:33:44:55";
        existingGateway.name = "Gateway 2";
        existingGateway.description = "Description 123";
        existingGateway.network = { code: "networkCode" } as any;

        mockFind.mockResolvedValue([existingGateway]);

        await expect(
            repo.createGateway("networkCode", "00:11:22:33:44:55", "another", "Description 1")
        ).rejects.toThrow(ConflictError);
    });

    it("create gateway: bad request if macAddress is undefined", async () => {
        await expect(
            repo.createGateway("networkCode", undefined, "Gateway", "Descrizione")
        ).rejects.toThrow(BadRequest);
    });

    it("create gateway: bad request if macAddress is null", async () => {
        await expect(
            repo.createGateway("networkCode", null, "Gateway", "Descrizione")
        ).rejects.toThrow(BadRequest);
    });

    it("create gateway: name undefined", async () => {
        mockFind.mockResolvedValue([]);

        const savedGateway = new GatewayDAO();
        savedGateway.macAddress = "00:11:22:33:44:55";
        savedGateway.name = undefined;
        savedGateway.description = "Description 1";
        savedGateway.network = { code: "networkCode" } as any;

        mockSave.mockResolvedValue(savedGateway);

        const result = await repo.createGateway("networkCode", "00:11:22:33:44:55", undefined, "Description 1");

        expect(result).toBeInstanceOf(GatewayDAO);
        expect(result.macAddress).toBe("00:11:22:33:44:55");
        expect(result.description).toBe("Description 1");
        expect(mockSave).toHaveBeenCalledWith({
            macAddress: "00:11:22:33:44:55",
            name: undefined,
            description: "Description 1",
            network: { code: "networkCode" }
        });
    });

    it("create gateway: name null", async () => {
        mockFind.mockResolvedValue([]);

        const savedGateway = new GatewayDAO();
        savedGateway.macAddress = "00:11:22:33:44:55";
        savedGateway.name = null;
        savedGateway.description = "Description 1";
        savedGateway.network = { code: "networkCode" } as any;

        mockSave.mockResolvedValue(savedGateway);

        const result = await repo.createGateway("networkCode", "00:11:22:33:44:55", null, "Description 1");

        expect(result).toBeInstanceOf(GatewayDAO);
        expect(result.macAddress).toBe("00:11:22:33:44:55");
        expect(result.description).toBe("Description 1");
        expect(mockSave).toHaveBeenCalledWith({
            macAddress: "00:11:22:33:44:55",
            name: null,
            description: "Description 1",
            network: { code: "networkCode" }
        });
    });

    it("create gateway: description undefined", async () => {
        mockFind.mockResolvedValue([]);

        const savedGateway = new GatewayDAO();
        savedGateway.macAddress = "00:11:22:33:44:55";
        savedGateway.description = undefined;
        savedGateway.name = "Gateway 1";
        savedGateway.network = { code: "networkCode" } as any;

        mockSave.mockResolvedValue(savedGateway);

        const result = await repo.createGateway("networkCode", "00:11:22:33:44:55", "Gateway 1", undefined);

        expect(result).toBeInstanceOf(GatewayDAO);
        expect(result.macAddress).toBe("00:11:22:33:44:55");
        expect(result.name).toBe("Gateway 1");
        expect(mockSave).toHaveBeenCalledWith({
            macAddress: "00:11:22:33:44:55",
            name: "Gateway 1",
            description: undefined,
            network: { code: "networkCode" }
        });
    });

    it("create gateway: description null", async () => {
        mockFind.mockResolvedValue([]);

        const savedGateway = new GatewayDAO();
        savedGateway.macAddress = "00:11:22:33:44:55";
        savedGateway.name = "Gateway 1";
        savedGateway.description = null;
        savedGateway.network = { code: "networkCode" } as any;

        mockSave.mockResolvedValue(savedGateway);

        const result = await repo.createGateway("networkCode", "00:11:22:33:44:55", "Gateway 1", null);

        expect(result).toBeInstanceOf(GatewayDAO);
        expect(result.macAddress).toBe("00:11:22:33:44:55");
        expect(result.name).toBe("Gateway 1");
        expect(mockSave).toHaveBeenCalledWith({
            macAddress: "00:11:22:33:44:55",
            name: "Gateway 1",
            description: null,
            network: { code: "networkCode" }
        });
    });

    it("create gateway: bad request if macAddress is empty", async () => {
        await expect(
            repo.createGateway("networkCode", "", "Gateway", "Descrizione")
        ).rejects.toThrow(BadRequest);
    });

    it("get gateway by mac address", async () => {
        const existingGateway = new GatewayDAO();
        existingGateway.macAddress = "00:11:22:33:44:55";
        existingGateway.name = "Gateway 1";
        existingGateway.description = "Description 123";
        existingGateway.network = { code: "networkCode" } as any;

        mockFind.mockResolvedValue([existingGateway]);

        const result = await repo.getGatewayByMacAddress("networkCode", "00:11:22:33:44:55");

        expect(result).toBeInstanceOf(GatewayDAO);
        expect(result.macAddress).toBe("00:11:22:33:44:55");
        expect(result.name).toBe("Gateway 1");
        expect(result.description).toBe("Description 123");
        expect(mockFind).toHaveBeenCalledWith({
            where: { macAddress: "00:11:22:33:44:55", network: { code: "networkCode" } },
            relations: { sensors: true }
        });
    });

    it("get gateway by mac address: not found", async () => {
        mockFind.mockResolvedValue([]);
        await expect(
            repo.getGatewayByMacAddress("networkCode", "00:11:22:33:44:55")
        ).rejects.toThrow(NotFoundError);
    });

    it("get gateway by mac address: not found (macAddress null)", async () => {
        mockFind.mockResolvedValue([]);       
        await expect(
            repo.getGatewayByMacAddress("networkCode", null)
        ).rejects.toThrow(NotFoundError);
    });

    it("get gateway by mac address: not found (macAddress empty)", async () => {
        mockFind.mockResolvedValue([]);
        await expect(
            repo.getGatewayByMacAddress("networkCode", "")
        ).rejects.toThrow(NotFoundError);
    });
    it("get gateway by mac address: not found (networkCode undefined)", async () => {
    mockFind.mockResolvedValue([]);
    await expect(
        repo.getGatewayByMacAddress(undefined, "00:11:22:33:44:55")
    ).rejects.toThrow(NotFoundError);
});

    it("get gateway by mac address: not found (networkCode null)", async () => {
        mockFind.mockResolvedValue([]);
        await expect(
            repo.getGatewayByMacAddress(null, "00:11:22:33:44:55")
        ).rejects.toThrow(NotFoundError);
    });

    it("get gateway by mac address: not found (networkCode empty)", async () => {
        mockFind.mockResolvedValue([]);
        await expect(
            repo.getGatewayByMacAddress("", "00:11:22:33:44:55")
        ).rejects.toThrow(NotFoundError);
    });

    it("get gateway by mac address: not found (macAddress undefined)", async () => {
        mockFind.mockResolvedValue([]);
        await expect(
            repo.getGatewayByMacAddress("networkCode", undefined)
        ).rejects.toThrow(NotFoundError);
    });

    it("update gateway", async () => {
        const existingGateway = new GatewayDAO();
        existingGateway.macAddress = "00:11:22:33:44:55";
        existingGateway.name = "Gateway 1";
        existingGateway.description = "Description 123";
        existingGateway.network = { code: "networkCode" } as any;

        const updatedGateway = new GatewayDAO();
        updatedGateway.macAddress = "66:77:88:99:AA:BB";
        updatedGateway.name = "Updated Gateway";
        updatedGateway.description = "Updated Description";
        updatedGateway.network = { code: "networkCode" } as any;

        mockFind.mockReturnValueOnce([existingGateway]);
        mockFind.mockReturnValueOnce([]);
        mockUpdate.mockReturnValueOnce([updatedGateway]);
        mockFind.mockReturnValueOnce([updatedGateway]);
        

        // Chiamata al metodo da testare
        await repo.updateGateway(
            "networkCode",
            "00:11:22:33:44:55", // macAddressParams
            "66:77:88:99:AA:BB", // macAddressBody
            "Updated Gateway",
            "Updated Description"
        );
        // Verifica che update sia stato chiamato con i parametri giusti
        expect(mockUpdate).toHaveBeenCalledWith(
            "00:11:22:33:44:55", // macAddressParams
            {
              macAddress: "66:77:88:99:AA:BB", // macAddressBody
              name: "Updated Gateway",
              description: "Updated Description"
            }
        );
      });

    it("update gateway: macAddressBody empty", async () => {
        const existingGateway = new GatewayDAO();
        existingGateway.macAddress = "00:11:22:33:44:55";
        existingGateway.name = "Gateway 1";
        existingGateway.description = "Description 123";
        existingGateway.network = { code: "networkCode" } as any;

        const updatedGateway = new GatewayDAO();
        updatedGateway.macAddress = "00:11:22:33:44:55";
        updatedGateway.name = "Updated Gateway";
        updatedGateway.description = "Description 123";
        updatedGateway.network = { code: "networkCode" } as any;

        mockFind.mockReturnValueOnce([existingGateway]);
        mockFind.mockReturnValueOnce([]);
        mockUpdate.mockReturnValueOnce([updatedGateway]);
        mockFind.mockReturnValueOnce([updatedGateway]);

        await repo.updateGateway(
            "networkCode",
            "00:11:22:33:44:55",
            "", // macAddressBody vuoto
            "Updated Gateway",
            "Updated Description"
        );
        expect(mockUpdate).toHaveBeenCalledWith(
            "00:11:22:33:44:55",
            {
                macAddress: "00:11:22:33:44:55", 
                name: "Updated Gateway",
                description: "Updated Description"
            }
        );
    });

    it("update gateway: name empty", async () => {
        const existingGateway = new GatewayDAO();
        existingGateway.macAddress = "00:11:22:33:44:55";
        existingGateway.name = "Gateway 1";
        existingGateway.description = "Description 123";
        existingGateway.network = { code: "networkCode" } as any;

        const updatedGateway = new GatewayDAO();
        updatedGateway.macAddress = "66:77:88:99:AA:BB";
        updatedGateway.name = "Gateway 1"; // nome originale
        updatedGateway.description = "Updated Description";
        updatedGateway.network = { code: "networkCode" } as any;

        mockFind.mockReturnValueOnce([existingGateway]);
        mockFind.mockReturnValueOnce([]);
        mockUpdate.mockReturnValueOnce([updatedGateway]);
        mockFind.mockReturnValueOnce([updatedGateway]);

        await repo.updateGateway(
            "networkCode",
            "00:11:22:33:44:55",
            "66:77:88:99:AA:BB",
            "", // name vuoto
            "Updated Description"
        );
        expect(mockUpdate).toHaveBeenCalledWith(
            "00:11:22:33:44:55",
            {
                macAddress: "66:77:88:99:AA:BB",
                name: "Gateway 1", // nome originale
                description: "Updated Description"
            }
        );
    });

    it("update gateway: description empty", async () => {
        const existingGateway = new GatewayDAO();
        existingGateway.macAddress = "00:11:22:33:44:55";
        existingGateway.name = "Gateway 1";
        existingGateway.description = "Description 123";
        existingGateway.network = { code: "networkCode" } as any;

        const updatedGateway = new GatewayDAO();
        updatedGateway.macAddress = "66:77:88:99:AA:BB";
        updatedGateway.name = "Updated Gateway";
        updatedGateway.description = "Description 123"; // descrizione originale
        updatedGateway.network = { code: "networkCode" } as any;

        mockFind.mockReturnValueOnce([existingGateway]);
        mockFind.mockReturnValueOnce([]);
        mockUpdate.mockReturnValueOnce([updatedGateway]);
        mockFind.mockReturnValueOnce([updatedGateway]);


        await repo.updateGateway(
            "networkCode",
            "00:11:22:33:44:55",
            "66:77:88:99:AA:BB",
            "Updated Gateway",
            "" // descrizione vuota
        );
        expect(mockUpdate).toHaveBeenCalledWith(
            "00:11:22:33:44:55",
            {
                macAddress: "66:77:88:99:AA:BB",
                name: "Updated Gateway",
                description: "Description 123" // descrizione originale
            }
        );
    });

    it("update gateway: not found", async () => {
        mockFind.mockResolvedValue([]);

        await expect(
            repo.updateGateway("networkCode", "00:11:22:33:44:55", "another", "name", "description")
        ).rejects.toThrow(NotFoundError);
    });

    it("update gateway: macAddressBody undefined", async () => {
        const existingGateway = new GatewayDAO();
        existingGateway.macAddress = "00:11:22:33:44:55";
        existingGateway.name = "Gateway 1";
        existingGateway.description = "Description 123";
        existingGateway.network = { code: "networkCode" } as any;

        const updatedGateway = new GatewayDAO();
        updatedGateway.macAddress = "00:11:22:33:44:55"; // mantiene il macAddress originale
        updatedGateway.name = "Updated Gateway";
        updatedGateway.description = "Updated Description";
        updatedGateway.network = { code: "networkCode" } as any;

        mockFind.mockReturnValueOnce([existingGateway]);
        mockFind.mockReturnValueOnce([]);
        mockUpdate.mockReturnValueOnce([updatedGateway]);
        mockFind.mockReturnValueOnce([updatedGateway]);

        await repo.updateGateway(
            "networkCode",
            "00:11:22:33:44:55",
            undefined,
            "Updated Gateway",
            "Updated Description"
        );
        expect(mockUpdate).toHaveBeenCalledWith(
            "00:11:22:33:44:55",
            {
                macAddress: "00:11:22:33:44:55", // mantiene il macAddress originale
                name: "Updated Gateway", 
                description: "Updated Description"
            }
        );
    });

    it("update gateway: name undefined", async () => {
        const existingGateway = new GatewayDAO();
        existingGateway.macAddress = "00:11:22:33:44:55";
        existingGateway.name = "Gateway 1";
        existingGateway.description = "Description 123";
        existingGateway.network = { code: "networkCode" } as any;

        const updatedGateway = new GatewayDAO();
        updatedGateway.macAddress = "66:77:88:99:AA:BB";
        updatedGateway.name = "Gateway 1"; // nome originale
        updatedGateway.description = "Updated Description";
        updatedGateway.network = { code: "networkCode" } as any;

        mockFind.mockReturnValueOnce([existingGateway]);
        mockFind.mockReturnValueOnce([]);
        mockUpdate.mockReturnValueOnce([updatedGateway]);
        mockFind.mockReturnValueOnce([updatedGateway]);

        await repo.updateGateway(
            "networkCode",
            "00:11:22:33:44:55",
            "66:77:88:99:AA:BB",
            undefined, // name vuoto
            "Updated Description"
        );
        expect(mockUpdate).toHaveBeenCalledWith(
            "00:11:22:33:44:55",
            {
                macAddress: "66:77:88:99:AA:BB",
                name: "Gateway 1", // nome originale
                description: "Updated Description"
            }
        );
    });

    it("update gateway: description undefined", async () => {
        const existingGateway = new GatewayDAO();
        existingGateway.macAddress = "00:11:22:33:44:55";
        existingGateway.name = "Gateway 1";
        existingGateway.description = "Description 123";
        existingGateway.network = { code: "networkCode" } as any;

        const updatedGateway = new GatewayDAO();
        updatedGateway.macAddress = "66:77:88:99:AA:BB";
        updatedGateway.name = "Updated Gateway";
        updatedGateway.description = "Description 123"; // descrizione originale
        updatedGateway.network = { code: "networkCode" } as any;

        mockFind.mockReturnValueOnce([existingGateway]);
        mockFind.mockReturnValueOnce([]);
        mockUpdate.mockReturnValueOnce([updatedGateway]);
        mockFind.mockReturnValueOnce([updatedGateway]);


        await repo.updateGateway(
            "networkCode",
            "00:11:22:33:44:55",
            "66:77:88:99:AA:BB",
            "Updated Gateway",
            undefined // descrizione undefined
        );
        expect(mockUpdate).toHaveBeenCalledWith(
            "00:11:22:33:44:55",
            {
                macAddress: "66:77:88:99:AA:BB",
                name: "Updated Gateway",
                description: "Description 123" // descrizione originale
            }
        );
    });

    it("update gateway: macAddressBody null", async () => {
        const existingGateway = new GatewayDAO();
        existingGateway.macAddress = "00:11:22:33:44:55";
        existingGateway.name = "Gateway 1";
        existingGateway.description = "Description 123";
        existingGateway.network = { code: "networkCode" } as any;

        const updatedGateway = new GatewayDAO();
        updatedGateway.macAddress = "00:11:22:33:44:55"; // mantiene il macAddress originale
        updatedGateway.name = "Updated Gateway";
        updatedGateway.description = "Updated Description";
        updatedGateway.network = { code: "networkCode" } as any;

        mockFind.mockReturnValueOnce([existingGateway]);
        mockFind.mockReturnValueOnce([]);
        mockUpdate.mockReturnValueOnce([updatedGateway]);
        mockFind.mockReturnValueOnce([updatedGateway]);

        await repo.updateGateway(
            "networkCode",
            "00:11:22:33:44:55",
            null,
            "Updated Gateway",
            "Updated Description"
        );
        expect(mockUpdate).toHaveBeenCalledWith(
            "00:11:22:33:44:55",
            {
                macAddress: "00:11:22:33:44:55", // mantiene il macAddress originale
                name: "Updated Gateway", 
                description: "Updated Description"
            })
    });
    

    it("update gateway: name null", async () => {
        const existingGateway = new GatewayDAO();
        existingGateway.macAddress = "00:11:22:33:44:55";
        existingGateway.name = "Gateway 1";
        existingGateway.description = "Description 123";
        existingGateway.network = { code: "networkCode" } as any;

        const updatedGateway = new GatewayDAO();
        updatedGateway.macAddress = "66:77:88:99:AA:BB";
        updatedGateway.name = "Gateway 1"; // nome originale
        updatedGateway.description = "Updated Description";
        updatedGateway.network = { code: "networkCode" } as any;

        mockFind.mockReturnValueOnce([existingGateway]);
        mockFind.mockReturnValueOnce([]);
        mockUpdate.mockReturnValueOnce([updatedGateway]);
        mockFind.mockReturnValueOnce([updatedGateway]);

        await repo.updateGateway(
            "networkCode",
            "00:11:22:33:44:55",
            "66:77:88:99:AA:BB",
            null, // name vuoto
            "Updated Description"
        );
        expect(mockUpdate).toHaveBeenCalledWith(
            "00:11:22:33:44:55",
            {
                macAddress: "66:77:88:99:AA:BB",
                name: "Gateway 1", // nome originale
                description: "Updated Description"
            }
        );
    });

    it("update gateway: description null", async () => {
        const existingGateway = new GatewayDAO();
        existingGateway.macAddress = "00:11:22:33:44:55";
        existingGateway.name = "Gateway 1";
        existingGateway.description = "Description 123";
        existingGateway.network = { code: "networkCode" } as any;

        const updatedGateway = new GatewayDAO();
        updatedGateway.macAddress = "66:77:88:99:AA:BB";
        updatedGateway.name = "Updated Gateway";
        updatedGateway.description = "Description 123"; // descrizione originale
        updatedGateway.network = { code: "networkCode" } as any;

        mockFind.mockReturnValueOnce([existingGateway]);
        mockFind.mockReturnValueOnce([]);
        mockUpdate.mockReturnValueOnce([updatedGateway]);
        mockFind.mockReturnValueOnce([updatedGateway]);


        await repo.updateGateway(
            "networkCode",
            "00:11:22:33:44:55",
            "66:77:88:99:AA:BB",
            "Updated Gateway",
            null // descrizione null
        );
        expect(mockUpdate).toHaveBeenCalledWith(
            "00:11:22:33:44:55",
            {
                macAddress: "66:77:88:99:AA:BB",
                name: "Updated Gateway",
                description: "Description 123" // descrizione originale
            }
        );
    });

    it("update gateway: conflict", async () => {
        const existingGateway = new GatewayDAO();
        existingGateway.macAddress = "00:11:22:33:44:55";
        existingGateway.name = "Gateway 1";
        existingGateway.description = "Description 123";
        existingGateway.network = { code: "networkCode" } as any;

        const conflictingGateway = new GatewayDAO();
        conflictingGateway.macAddress = "66:77:88:99:AA:BB";
        conflictingGateway.name = "Gateway 2";
        conflictingGateway.description = "Description 456";
        conflictingGateway.network = { code: "networkCode" } as any;

        mockFind.mockReturnValueOnce([existingGateway]);
        mockFind.mockReturnValueOnce([conflictingGateway]);

        await expect(
            repo.updateGateway("networkCode", "00:11:22:33:44:55", "00:11:22:33:44:55", "name", "description")
        ).rejects.toThrow(ConflictError);
    });

    it("delete gateway", async () => {
        const existingGateway = new GatewayDAO();
        existingGateway.macAddress = "00:11:22:33:44:55";
        existingGateway.name = "Gateway 1";
        existingGateway.description = "Description 123";
        existingGateway.network = { code: "networkCode" } as any;

        mockFind.mockResolvedValue([existingGateway]);
        mockRemove.mockResolvedValue(undefined);

        await repo.deleteGateway("networkCode", "00:11:22:33:44:55");

        expect(mockRemove).toHaveBeenCalledWith(existingGateway);
    });

    it("delete gateway: not found", async () => {
        mockFind.mockResolvedValue([]);

        await expect(
            repo.deleteGateway("networkCode", "00:11:22:33:44:55")
        ).rejects.toThrow(NotFoundError);
    });

    it("delete gateway: macAddress undefined", async () => {
    mockFind.mockResolvedValue([]);
    await expect(
        repo.deleteGateway("networkCode", undefined)
    ).rejects.toThrow(NotFoundError);
    });

    it("delete gateway: macAddress null", async () => {
        mockFind.mockResolvedValue([]);
        await expect(
            repo.deleteGateway("networkCode", null)
        ).rejects.toThrow(NotFoundError);
    });

    it("delete gateway: macAddress empty", async () => {
        mockFind.mockResolvedValue([]);
        await expect(
            repo.deleteGateway("networkCode", "")
        ).rejects.toThrow(NotFoundError);
    });

    it("delete gateway: networkCode undefined", async () => {
        mockFind.mockResolvedValue([]);
        await expect(
            repo.deleteGateway(undefined, "00:11:22:33:44:55")
        ).rejects.toThrow(NotFoundError);
    });

    it("delete gateway: networkCode null", async () => {
        mockFind.mockResolvedValue([]);
        await expect(
            repo.deleteGateway(null, "00:11:22:33:44:55")
        ).rejects.toThrow(NotFoundError);
    });

    it("delete gateway: networkCode empty", async () => {
        mockFind.mockResolvedValue([]);
        await expect(
            repo.deleteGateway("", "00:11:22:33:44:55")
        ).rejects.toThrow(NotFoundError);
    });

    it("get all gateways", async () => {
        const existingGateway1 = new GatewayDAO();
        existingGateway1.macAddress = "00:11:22:33:44:55";
        existingGateway1.name = "Gateway 1";
        existingGateway1.description = "Description 123";
        existingGateway1.network = { code: "networkCode" } as any;

        const existingGateway2 = new GatewayDAO();
        existingGateway2.macAddress = "66:77:88:99:AA:BB";
        existingGateway2.name = "Gateway 2";
        existingGateway2.description = "Description 456";
        existingGateway2.network = { code: "networkCode" } as any;

        mockFind.mockResolvedValue([existingGateway1, existingGateway2]);

        const result = await repo.getAllGateways("networkCode");

        expect(result).toHaveLength(2);
        expect(result[0]).toBe(existingGateway1);
        expect(result[1]).toBe(existingGateway2);
    });
    it("get all gateways: no gateway", async () => {
        mockFind.mockResolvedValue([]);

        const result = await repo.getAllGateways("networkCode");

        expect(result).toHaveLength(0);
    });
    it("get all gateways: netowrkCode undefined", async () => {
        const result = await repo.getAllGateways(undefined);
        expect(result).toHaveLength(0);
    });
    it("get all gateways: networkCode empty", async () => {
        const result = await repo.getAllGateways("");
        expect(result).toHaveLength(0);

    });
    it("get all gateways: networkCode null", async () => {
        const result = await repo.getAllGateways(null);
        expect(result).toHaveLength(0);
    });
    
    


  });