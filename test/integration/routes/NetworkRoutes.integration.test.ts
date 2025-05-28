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
  const mockNetwork: Network = {
    code: 'net1',
    name: 'Network 1',
    description: 'desc1'
  };

  afterEach(() => {
    jest.clearAllMocks();
  });
  // Test:
  it('get all networks', async () => {
    const mockNetworks: Network[] = [mockNetwork];

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.getAllNetworks as jest.Mock).mockResolvedValue(mockNetworks);

    const response = await request(app)
      .get('/api/v1/networks')
      .set('Authorization', token);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockNetworks);
    expect(authService.processToken).toHaveBeenCalledWith(token, []);
    expect(networkController.getAllNetworks).toHaveBeenCalled();
  });

  // Test: Unauthorized error
  it('get all networks: 401 UnauthorizedError', async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError('Unauthorized: No token provided');
    });

    const response = await request(app)
      .get('/api/v1/networks')
      .set('Authorization', 'Bearer invalid');

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
  });

  it('should call next(error) when controller throws an error', async () => {
    // Mock del servizio di autenticazione per passare l'autenticazione
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    
    // Mock del controller per lanciare un errore
    (networkController.getAllNetworks as jest.Mock).mockImplementation(() =>{
      throw new Error('Simulated controller error')
    });
  
    const response = await request(app)
      .get('/api/v1/networks')
      .set('Authorization', token);
  
    // Verifica che l'errore sia stato gestito dal middleware di errore
    expect(response.status).toBe(500);
    expect(networkController.getAllNetworks).toHaveBeenCalled();
  });

  // Test: Insufficient rights error
  // it('get all networks: 403 InsufficientRightsError', async () => {
  //   (authService.processToken as jest.Mock).mockImplementation(() => {
  //     throw new InsufficientRightsError('Forbidden: Insufficient rights');
  //   });

  //   const response = await request(app)
  //     .get('/api/v1/networks')
  //     .set('Authorization', token);

  //   expect(response.status).toBe(403);
  //   expect(response.body.message).toMatch(/Forbidden/);
  // });

  // Test: Create a new network
  it('create a new network', async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.createNetwork as jest.Mock).mockResolvedValue(undefined);

    const response = await request(app)
      .post('/api/v1/networks')
      .set('Authorization', token)
      .send(mockNetwork);

    expect(response.status).toBe(201);
    expect(networkController.createNetwork).toHaveBeenCalledWith(mockNetwork);
  });

  // Test: Create a network with duplicate code
  it('should not create a network with duplicate code', async () => {
    const duplicateNetwork: Network = { code: 'net1', name: 'Duplicate', description: 'desc' };

    (authService.processToken as jest.Mock).mockResolvedValue(undefined);

    // Crea un errore con status 409
    const conflictError = new Error('Network code already exists');
    (conflictError as any).status = 409;
    (networkController.createNetwork as jest.Mock).mockImplementation(() => { throw conflictError; });

    const response = await request(app)
      .post('/api/v1/networks')
      .set('Authorization', token)
      .send(duplicateNetwork);

    expect(response.status).toBe(409); // 409 = Conflict
  });

  // Test: Get a specific network
  it('get a specific network', async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.getNetworkByCode as jest.Mock).mockResolvedValue(mockNetwork);

    const response = await request(app)
      .get('/api/v1/networks/net1')
      .set('Authorization', token);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockNetwork);
    expect(networkController.getNetworkByCode).toHaveBeenCalledWith('net1');
  });

  // Test: Get a non-existent network
  it('should return 404 for non-existent network', async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);

    // Crea un errore con status 404
    const notFoundError = new Error('Network not found');
    (notFoundError as any).status = 404;
    (networkController.getNetworkByCode as jest.Mock).mockImplementation(() => { throw notFoundError; });

    const response = await request(app)
      .get('/api/v1/networks/doesnotexist')
      .set('Authorization', token);

    expect(response.status).toBe(404);
  });

  // Test: Update a network
  it('update a network', async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.updateNetwork as jest.Mock).mockResolvedValue(undefined);

    const updatedNetwork: Network = { code: 'net1', name: 'Updated Network 1', description: 'desc1' };

    const response = await request(app)
      .patch('/api/v1/networks/net1')
      .set('Authorization', token)
      .send(updatedNetwork);

    expect(response.status).toBe(204);
    expect(networkController.updateNetwork).toHaveBeenCalledWith(updatedNetwork, 'net1');
  });

  // Test: Update a non-existent network
  it('should return 404 when updating non-existent network', async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);

    // Crea un errore con status 404
    const notFoundError = new Error('Network not found');
    (notFoundError as any).status = 404;
    (networkController.updateNetwork as jest.Mock).mockImplementation(() => { throw notFoundError; });

    const updatedNetwork: Network = { code: 'doesnotexist', name: 'Nope', description: 'desc' };
    const response = await request(app)
      .patch('/api/v1/networks/doesnotexist')
      .set('Authorization', token)
      .send(updatedNetwork);

    expect(response.status).toBe(404);
  });

  // Test: Delete a network
  it('delete a network', async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);
    (networkController.deleteNetwork as jest.Mock).mockResolvedValue(undefined);

    const response = await request(app)
      .delete('/api/v1/networks/net1')
      .set('Authorization', token);

    expect(response.status).toBe(204);
    expect(networkController.deleteNetwork).toHaveBeenCalledWith('net1');
  });
  // Test: Delete a non-existent network
  it('should return 404 when deleting non-existent network', async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);

    // Crea un errore con status 404
    const notFoundError = new Error('Network not found');
    (notFoundError as any).status = 404;
    (networkController.deleteNetwork as jest.Mock).mockImplementation(() => { throw notFoundError; });

    const response = await request(app)
      .delete('/api/v1/networks/doesnotexist')
      .set('Authorization', token);

    expect(response.status).toBe(404);
  });

  // Test: Create a network with invalid data
  it('should return 400 for invalid network creation', async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);

    const invalidNetwork = { code: '', name: 'Invalid Network' }; // Missing required fields

    // Mock: errore 400
    const badRequestError = new Error('Bad request');
    (badRequestError as any).status = 400;
    (networkController.createNetwork as jest.Mock).mockImplementation(() => { throw badRequestError; });

    const response = await request(app)
      .post('/api/v1/networks')
      .set('Authorization', token)
      .send(invalidNetwork);

    expect(response.status).toBe(400); // 400 = Bad Request
  });

  // Test: Update a network with invalid data
  it('should return 400 for invalid network update', async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);

    const invalidNetwork = { code: '', name: 'Invalid Network' }; // Missing required fields

    // Mock: errore 400
    const badRequestError = new Error('Bad request');
    (badRequestError as any).status = 400;
    (networkController.updateNetwork as jest.Mock).mockImplementation(() => { throw badRequestError; });

    const response = await request(app)
      .patch('/api/v1/networks/net1')
      .set('Authorization', token)
      .send(invalidNetwork);

    expect(response.status).toBe(400); // 400 = Bad Request
  });

  // Test: Unauthorized access to create network
  it('should return 401 if not authenticated on create', async () => {
    const response = await request(app)
      .post('/api/v1/networks')
      .send(mockNetwork); // No Authorization header

    expect(response.status).toBe(401); 
  });
  // Test: Unauthorized access to update network
  it('should return 401 if not authenticated on update', async () => {
    const response = await request(app)
      .patch('/api/v1/networks/net1')
      .send(mockNetwork); // No Authorization header

    expect(response.status).toBe(401); 
  });

  // Test: Unauthorized access to delete network
  it('should return 401 if not authenticated on delete', async () => {
    const response = await request(app)
      .delete('/api/v1/networks/net1'); // No Authorization header

    expect(response.status).toBe(401); 
  }
  );
  // Test: Unauthorized access to get all networks
  it('should return 401 if not authenticated on get all networks', async () => {
    const response = await request(app)
      .get('/api/v1/networks'); // No Authorization header

    expect(response.status).toBe(401); 
  }
  );

  // Test: Unauthorized access to get specific network
  it('should return 401 if not authenticated on get specific network', async () => {
    const response = await request(app)
      .get('/api/v1/networks/net1'); // No Authorization header

    expect(response.status).toBe(401); 
  }
  );

  // Test: Unauthorized access to get specific network with invalid code
  it('should return 401 if not authenticated on get specific network with invalid code', async () => {
    const response = await request(app)
      .get('/api/v1/networks/invalidcode'); // No Authorization header

    expect(response.status).toBe(401); 
  }   
  );

  // Test: Unauthorized access to get specific network with empty code
  it('should return 401 if not authenticated on get specific network with empty code', async () => {
    const response = await request(app)
      .get('/api/v1/networks/'); // No Authorization header

    expect(response.status).toBe(401); 
  }
  );
   
  // Test: Errore linea 14 - Get all networks with invalid token
  it ('should return unauthorized if token is invalid', async () => {
    (authService.processToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError('Unauthorized: Invalid token');
    });
    const response = await request(app)
      .get('/api/v1/networks')
      .set('Authorization', 'Bearer invalidtoken');
    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized/);
  }
  );
  

});