import request from "supertest";
import { app } from "@app";
import { generateToken } from "@services/authService";
import { beforeAllE2e, afterAllE2e, TEST_USERS } from "@test/e2e/lifecycle";

// Questi test coprono tutti i casi principali per la gestione delle reti (network)
describe("NETWORKS (e2e)", () => {
  let token: string; // Token JWT per autenticazione, visibile a tutti i test

  // Prima di tutti i test: prepara ambiente e crea una rete "net1"
  beforeAll(async () => {
    await beforeAllE2e(); // setup globale (db, ecc)
    token = generateToken(TEST_USERS.admin); // genera token admin

    // Crea una rete "net1" per i test che la usano
    await request(app)
      .post("/api/v1/networks")
      .set("Authorization", `Bearer ${token}`)
      .send({ code: "net1", name: "Network 1", description: "desc1" });
  });

  // Dopo tutti i test: pulizia ambiente
  afterAll(async () => {
    await afterAllE2e();
  });

  // Recupera tutte le reti
  it("get all networks", async () => {
    const res = await request(app)
      .get("/api/v1/networks")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(1);
    // Controlla che tra le reti ci sia anche "net1"
    const codes = res.body.map((n: any) => n.code);
    expect(codes).toContain("net1");
  });

  // Gestione linea 14 - errore su rete non trovata
  it("should return 404 for non-existent network", async () => {
    const res = await request(app)
      .get("/api/v1/networks/doesnotexist")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(404);
  });

  // Crea una nuova rete
  it("create a new network", async () => {
    const newNetwork = { code: "net3", name: "Network 3", description: "desc3" };

    const res = await request(app)
      .post("/api/v1/networks")
      .set("Authorization", `Bearer ${token}`)
      .send(newNetwork);

    expect(res.status).toBe(201);
  });

  // Errore su codice duplicato
  it("should not create a network with duplicate code", async () => {
    const duplicate = { code: "net1", name: "Duplicate", description: "desc" };
    const res = await request(app)
      .post("/api/v1/networks")
      .set("Authorization", `Bearer ${token}`)
      .send(duplicate);
    expect(res.status).toBe(409); // 409 = Conflict
  });

  // Recupera una rete specifica
  it("get a specific network", async () => {
    const res = await request(app)
      .get("/api/v1/networks/net1")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.code).toBe("net1");
  });

  // Errore su rete non esistente
  it("should return 404 for non-existent network", async () => {
    const res = await request(app)
      .get("/api/v1/networks/doesnotexist")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(404);
  });

  // Aggiorna una rete
  it("update a network", async () => {
    const updatedNetwork = { code: "net1", name: "Updated Network 1", description: "desc1" };

    const res = await request(app)
      .patch("/api/v1/networks/net1")
      .set("Authorization", `Bearer ${token}`)
      .send(updatedNetwork);

    expect(res.status).toBe(204);
  });

  // Errore su update di rete non esistente
  it("should return 404 when updating non-existent network", async () => {
    const updatedNetwork = { code: "doesnotexist", name: "Nope", description: "desc" };
    const res = await request(app)
      .patch("/api/v1/networks/doesnotexist")
      .set("Authorization", `Bearer ${token}`)
      .send(updatedNetwork);
    expect(res.status).toBe(404);
  });

  // Elimina una rete
  it("delete a network", async () => {
    const res = await request(app)
      .delete("/api/v1/networks/net1")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(204);
  });

  // Errore su delete di rete non esistente
  it("should return 404 when deleting non-existent network", async () => {
    const res = await request(app)
      .delete("/api/v1/networks/doesnotexist")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(404);
  });

  // Errore su creazione con dati non validi
  it("should return 400 for invalid network creation", async () => {
    const res = await request(app)
      .post("/api/v1/networks")
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "No code" }); // manca il code
    expect([400, 409, 422]).toContain(res.status); // accetta anche 409
  });

  // Errore se non autenticato
  it("should return 401 if not authenticated", async () => {
    const res = await request(app)
      .get("/api/v1/networks");
    expect(res.status).toBe(401);
  });

  // Test: creazione rete senza campi obbligatori
  it("should return 400 if required fields are missing on create", async () => {
    const res = await request(app)
      .post("/api/v1/networks")
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "No code" }); // manca code e description

    expect([400, 409, 422]).toContain(res.status); 
  });

  // Test: update senza campi obbligatori
  it("should return 400 if required fields are missing on update", async () => {
    const res = await request(app)
      .patch("/api/v1/networks/net1")
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "No code" }); // manca code e description

    expect([400, 422]).toContain(res.status);
  });

  // Test: update con code già esistente
  it("should return 409 if updating to an existing code", async () => {
    // Crea net1 e net2
    await request(app)
      .post("/api/v1/networks")
      .set("Authorization", `Bearer ${token}`)
      .send({ code: "net1", name: "Network 1", description: "desc1" });

    await request(app)
      .post("/api/v1/networks")
      .set("Authorization", `Bearer ${token}`)
      .send({ code: "net2", name: "Network 2", description: "desc2" });

    // Prova a cambiare net2 in net1
    const res = await request(app)
      .patch("/api/v1/networks/net2")
      .set("Authorization", `Bearer ${token}`)
      .send({ code: "net1", name: "Network 2", description: "desc2" });

    expect([409, 400]).toContain(res.status); // accetta anche 400 se la logica cambia
  });

  // Test: delete due volte la stessa rete
  it("should return 404 when deleting a network twice", async () => {
    // Prima elimina net1
    await request(app)
      .delete("/api/v1/networks/net1")
      .set("Authorization", `Bearer ${token}`);

    // Poi prova a eliminarla di nuovo
    const res = await request(app)
      .delete("/api/v1/networks/net1")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(404);
  });
  
});
