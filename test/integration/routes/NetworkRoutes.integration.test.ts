import request from 'supertest';
import { app } from '@app';
import * as authService from '@services/authService';
import * as networkController from '@controllers/networkController';
import { Network } from '@dto/Network';
import { UnauthorizedError } from '@models/errors/UnauthorizedError';
import { InsufficientRightsError } from '@models/errors/InsufficientRightsError';
import { NetworkType } from '@models/NetworkType';

jest.mock('@services/authService');
jest.mock('@controllers/networkController');

describe('NetworkRoutes integration', () => {
  const token = 'Bearer faketoken';

  afterEach(() => {
    jest.clearAllMocks();
  });

  // Test: recupera tutte le reti (successo)
  it("get all networks", async () => {
    const mockNetworks: Network[] = [
      { code: 'net1', name: 'Network 1', description: 'Test network 1' },
      { code: 'net2', name: 'Network 2', description: 'Test network 2' }
    ];

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.getAllNetworks as jest.Mock).mockResolvedValue(mockNetworks);

    const response = await request(app)
      .get('/api/v1/networks')
      .set('Authorization', token);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockNetworks);
    expect(authService.processToken).toHaveBeenCalledWith(token, [NetworkType.Admin]);
    expect(networkController.getAllNetworks).toHaveBeenCalled();
  });

  // Test: recupera tutte le reti - errore 401 (token non valido)
  it("get all networks: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });

    const response = await request(app)
      .get('/api/v1/networks')
      .set('Authorization', 'Bearer invalid');

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
  });

  // Test: recupera tutte le reti - errore 403 (permessi insufficienti)
  it("get all networks: 403 InsufficientRightsError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Forbidden: Insufficient rights");
    });

    const response = await request(app)
      .get('/api/v1/networks')
      .set('Authorization', token);

    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Forbidden/);
  });

  // Test: crea una rete (successo)
  it("create network", async () => {
    const newNetwork: Network = {
      code: 'net3',
      name: 'Network 3',
      description: 'Test network 3'
    };
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.createNetwork as jest.Mock).mockResolvedValue(newNetwork);

    const response = await request(app)
      .post('/api/v1/networks')
      .set('Authorization', token)
      .send(newNetwork);

    expect(response.status).toBe(201);
    expect(response.body).toEqual(newNetwork);
    expect(authService.processToken).toHaveBeenCalledWith(token, [NetworkType.Admin]);
    expect(networkController.createNetwork).toHaveBeenCalledWith(newNetwork);
  });

  // Test: crea una rete - errore 401 (token non valido)
  it("create network: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });

    const response = await request(app)
      .post('/api/v1/networks')
      .set('Authorization', 'Bearer invalid')
      .send({ code: 'net4', name: 'Network 4', description: 'Test network 4' });

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
  });

  // Test: crea una rete - errore 403 (permessi insufficienti)
  it("create network: 403 InsufficientRightsError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Forbidden: Insufficient rights");
    });

    const response = await request(app)
      .post('/api/v1/networks')
      .set('Authorization', token)
      .send({ code: 'net4', name: 'Network 4', description: 'Test network 4' });

    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Forbidden/);
  });

  // Test: recupera una rete per codice (successo)
  it("get network by code", async () => {
    const mockNetwork: Network = {
      code: 'net1',
      name: 'Network 1',
      description: 'Test network 1'
    };
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.getNetworkByCode as jest.Mock).mockResolvedValue(mockNetwork);

    const response = await request(app)
      .get('/api/v1/networks/net1')
      .set('Authorization', token);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockNetwork);
    expect(authService.processToken).toHaveBeenCalledWith(token, [NetworkType.Admin]);
    expect(networkController.getNetworkByCode).toHaveBeenCalledWith('net1');
  });

  // Test: recupera una rete per codice - errore 404 (non trovata)
  it("get network by code: 404 NotFoundError", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.getNetworkByCode as jest.Mock).mockImplementation(() => {
      throw new Error("Network not found");
    });

    const response = await request(app)
      .get('/api/v1/networks/ghost')
      .set('Authorization', token);

    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Network not found/);
  });

  // Test: elimina una rete (successo)
  it("delete network", async () => {
    const mockNetwork: Network = {
      code: 'net1',
      name: 'Network 1',
      description: 'Test network 1'
    };
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.deleteNetwork as jest.Mock).mockResolvedValue(mockNetwork);

    const response = await request(app)
      .delete('/api/v1/networks/net1')
      .set('Authorization', token);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockNetwork);
    expect(authService.processToken).toHaveBeenCalledWith(token, [NetworkType.Admin]);
    expect(networkController.deleteNetwork).toHaveBeenCalledWith('net1');
  });

  // Test: elimina una rete - errore 404 (non trovata)
  it("delete network: 404 NotFoundError", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.deleteNetwork as jest.Mock).mockImplementation(() => {
      throw new Error("Network not found");
    });

    const response = await request(app)
      .delete('/api/v1/networks/ghost')
      .set('Authorization', token);

    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Network not found/);
  });

  // Test: aggiorna una rete (successo)
  it("update network", async () => {
    const updatedNetwork: Network = {
      code: 'net1',
      name: 'Updated Network 1',
      description: 'Updated test network 1'
    };
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.updateNetwork as jest.Mock).mockResolvedValue(updatedNetwork);

    const response = await request(app)
      .put('/api/v1/networks/net1')
      .set('Authorization', token)
      .send(updatedNetwork);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(updatedNetwork);
    expect(authService.processToken).toHaveBeenCalledWith(token, [NetworkType.Admin]);
    expect(networkController.updateNetwork).toHaveBeenCalledWith('net1', updatedNetwork);
  });

  // Test: aggiorna una rete - errore 404 (non trovata)
  it("update network: 404 NotFoundError", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.updateNetwork as jest.Mock).mockImplementation(() => {
      throw new Error("Network not found");
    });

    const response = await request(app)
      .put('/api/v1/networks/ghost')
      .set('Authorization', token)
      .send({ code: 'ghost', name: 'Ghost Network', description: 'This network does not exist' });

    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/Network not found/);
  });

  // Test: aggiorna una rete - errore 400 (bad request)
  it("update network: 400 BadRequestError", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.updateNetwork as jest.Mock).mockImplementation(() => {
      throw new Error("Bad request");
    });

    const response = await request(app)
      .put('/api/v1/networks/net1')
      .set('Authorization', token)
      .send({ code: 'net1', name: '', description: 'Invalid network' });

    expect(response.status).toBe(400);
    expect(response.body.message).toMatch(/Bad request/);
  });

  // Test: aggiorna una rete - errore 403 (permessi insufficienti)
  it("update network: 403 InsufficientRightsError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new InsufficientRightsError("Forbidden: Insufficient rights");
    });

    const response = await request(app)
      .put('/api/v1/networks/net1')
      .set('Authorization', token)
      .send({ code: 'net1', name: 'Network 1', description: 'Test network 1' });

    expect(response.status).toBe(403);
    expect(response.body.message).toMatch(/Forbidden/);
  });

  // Test: aggiorna una rete - errore 401 (token non valido)
  it("update network: 401 UnauthorizedError", async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: No token provided");
    });

    const response = await request(app)
      .put('/api/v1/networks/net1')
      .set('Authorization', 'Bearer invalid')
      .send({ code: 'net1', name: 'Network 1', description: 'Test network 1' });

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
  });

});