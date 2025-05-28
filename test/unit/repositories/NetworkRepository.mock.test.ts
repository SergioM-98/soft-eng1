import { NetworkRepository } from "@repositories/NetworkRepository";
import { NetworkDAO } from "@dao/NetworkDAO";
import { ConflictError } from "@models/errors/ConflictError";
import { NotFoundError } from "@models/errors/NotFoundError";

// Mock delle funzioni del repository TypeORM
const mockFind = jest.fn();
const mockSave = jest.fn();
const mockRemove = jest.fn();
const mockUpdate = jest.fn(); 

// Sostituisci il repository reale con i mock sopra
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

describe("NetworkRepository: mocked database", () => {
  // Istanza del repository da testare
  const repo = new NetworkRepository();

  // Pulisci tutti i mock prima di ogni test per evitare interferenze tra i test
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // Test: creazione di una nuova rete
  it("create network", async () => {
    // Nessuna rete con lo stesso code esiste già
    mockFind.mockResolvedValue([]);

    // Simula il salvataggio della rete
    const savedNetwork = new NetworkDAO();
    savedNetwork.code = "net123";
    savedNetwork.name = "Network 123";
    savedNetwork.description = "Test network";
    mockSave.mockResolvedValue(savedNetwork);

    // Chiama il metodo da testare
    const result = await repo.createNetwork("net123", "Network 123", "Test network");

    // Verifica che il risultato sia corretto e che il mock sia stato chiamato con i dati giusti
    expect(result).toBeInstanceOf(NetworkDAO);
    expect(result.code).toBe("net123");
    expect(result.name).toBe("Network 123");
    expect(result.description).toBe("Test network");
    expect(mockSave).toHaveBeenCalledWith({
      code: "net123",
      name: "Network 123",
      description: "Test network"
    });
  });

  // Test: errore di conflitto se esiste già una rete con lo stesso code
  it("create network: conflict", async () => {
    const existingNetwork = new NetworkDAO();
    existingNetwork.code = "net123";
    mockFind.mockResolvedValue([existingNetwork]);

    await expect(
      repo.createNetwork("net123", "Another Network", "Another description")
    ).rejects.toThrow(ConflictError);
  });

  // Test: recupero di una rete esistente tramite code
  it("get network by code", async () => {
    const existingNetwork = new NetworkDAO();
    existingNetwork.code = "net123";
    existingNetwork.name = "Network 123";
    existingNetwork.description = "Test network";
    mockFind.mockResolvedValue([existingNetwork]);

    const result = await repo.getNetworkByCode("net123");

    expect(result).toBeInstanceOf(NetworkDAO);
    expect(result.code).toBe("net123");
    expect(result.name).toBe("Network 123");
    expect(result.description).toBe("Test network");
  });

  // Test: errore se la rete cercata non esiste
  it("get network by code: not found", async () => {
    mockFind.mockResolvedValue([]);

    await expect(repo.getNetworkByCode("ghost")).rejects.toThrow(NotFoundError);
  });

  // Test: eliminazione di una rete esistente
  it("delete network", async () => {
    const existingNetwork = new NetworkDAO();
    existingNetwork.code = "net123";
    existingNetwork.name = "Network 123";
    existingNetwork.description = "Test network";
    mockFind.mockResolvedValue([existingNetwork]);

    await repo.deleteNetwork("net123");

    expect(mockRemove).toHaveBeenCalledWith(existingNetwork);
  });

  // Test: errore se si tenta di eliminare una rete che non esiste
  it("delete network: not found", async () => {
    mockFind.mockResolvedValue([]);

    await expect(repo.deleteNetwork("ghost")).rejects.toThrow(NotFoundError);
  });

  // Test: aggiornamento di una rete esistente senza conflitti
  it("update network", async () => {
    const existingNetwork = new NetworkDAO();
    existingNetwork.code = "net123";
    existingNetwork.name = "Network 123";
    existingNetwork.description = "Test network";

    // Prima chiamata: trova la rete da aggiornare
    // Seconda chiamata: nessun conflitto sul nuovo code
    mockFind
      .mockResolvedValueOnce([existingNetwork]) // getNetworkByCode
      .mockResolvedValueOnce([]); // no conflict

    mockUpdate.mockResolvedValue({});

    await repo.updateNetwork("net456", "Updated Network", "Updated description", "net123");

    // Verifica che il mock update sia stato chiamato con i parametri corretti
    expect(mockUpdate).toHaveBeenCalledWith(
      { code: "net123" },
      {
        code: "net456",
        name: "Updated Network",
        description: "Updated description"
      }
    );
  });

  // Test: errore se si tenta di aggiornare una rete che non esiste
  it("update network: not found", async () => {
    mockFind.mockResolvedValue([]);

    await expect(
      repo.updateNetwork("net456", "Updated Network", "Updated description", "ghost")
    ).rejects.toThrow(NotFoundError);
  });

  // Test: errore di conflitto se il nuovo code è già usato da un'altra rete
  it("update network: conflict", async () => {
    const existingNetwork = new NetworkDAO();
    existingNetwork.code = "net123";
    const conflictingNetwork = new NetworkDAO();
    conflictingNetwork.code = "net456";

    // Simula che esistano sia la rete da aggiornare che quella con il nuovo code (conflitto)
    mockFind.mockResolvedValue([existingNetwork, conflictingNetwork]);

    await expect(
      repo.updateNetwork("net456", "Updated Network", "Updated description", "net123")
    ).rejects.toThrow(ConflictError);
  });

  // Test: errore generico su createNetwork (es. errore DB)
  it("create network: generic error", async () => {
    mockFind.mockResolvedValue([]);
    mockSave.mockRejectedValue(new Error("DB error"));
    await expect(
      repo.createNetwork("net999", "Network 999", "desc")
    ).rejects.toThrow("DB error");
  });

  // Test: errore generico su updateNetwork (es. errore DB)
  it("update network: generic error", async () => {
    const existingNetwork = new NetworkDAO();
    existingNetwork.code = "net123";
    mockFind.mockResolvedValueOnce([existingNetwork]).mockResolvedValueOnce([]);
    mockUpdate.mockRejectedValue(new Error("DB error"));
    await expect(
      repo.updateNetwork("net456", "Updated Network", "Updated description", "net123")
    ).rejects.toThrow("DB error");
  });

  // Test: errore generico su deleteNetwork (es. errore DB)
  it("delete network: generic error", async () => {
    const existingNetwork = new NetworkDAO();
    existingNetwork.code = "net123";
    mockFind.mockResolvedValue([existingNetwork]);
    mockRemove.mockRejectedValue(new Error("DB error"));
    await expect(repo.deleteNetwork("net123")).rejects.toThrow("DB error");
  });

  // Test: errore se manca un campo obbligatorio in createNetwork
  it("create network: missing required field", async () => {
    await expect(
      repo.createNetwork(undefined as any, "Network", "desc")
    ).rejects.toThrow();
    await expect(
      repo.createNetwork("netX", undefined as any, "desc")
    ).rejects.toThrow();
    await expect(
      repo.createNetwork("netX", "Network", undefined as any)
    ).rejects.toThrow();
  });

  // Test: errore se manca un campo obbligatorio in updateNetwork
  it("update network: missing required field", async () => {
    await expect(
      repo.updateNetwork(undefined as any, "name", "desc", "netX")
    ).rejects.toThrow();
    await expect(
      repo.updateNetwork("netX", undefined as any, "desc", "netX")
    ).rejects.toThrow();
    await expect(
      repo.updateNetwork("netX", "name", undefined as any, "netX")
    ).rejects.toThrow();
  });

  // Test: errore generico su getAllNetworks (es. errore DB)
  it("getAllNetworks: generic error", async () => {
    mockFind.mockRejectedValue(new Error("DB error"));
    await expect(repo.getAllNetworks()).rejects.toThrow("DB error");
  });
});
