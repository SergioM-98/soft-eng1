import {processToken} from "@services/authService";
import { UnauthorizedError } from "@models/errors/UnauthorizedError";
import { UserRepository } from '@repositories/UserRepository';
import { NotFoundError } from '@models/errors/NotFoundError';
import {User as UserDTO} from '@dto/User';
import jwt from 'jsonwebtoken';
import { SECRET_KEY, TOKEN_LIFESPAN } from "@config";
import { UserType } from "@models/UserType";

jest.mock('@repositories/UserRepository');

const user: UserDTO = {
    username: 'testuser',
    type: UserType.Viewer,
    password: 'testpass'
}

describe("AuthService unit test", () => {
    it("should return an UnauthorizedErrore if token is not provided", async ()=> {
        await expect(processToken(undefined)).rejects.toThrow(UnauthorizedError);
    })

    it("should return UnauthorizedError if user is not found", async () => {
        // Crea un token valido per un utente che non esiste nel DB
        const token = jwt.sign(user, SECRET_KEY, { expiresIn: TOKEN_LIFESPAN });
        
        // Mock del repository per simulare utente non trovato
        (UserRepository.prototype.getUserByUsername as jest.Mock).mockRejectedValue(new NotFoundError(`User with username ${user.username} not found`));
        
        await expect(processToken(`Bearer ${token}`))
            .rejects
            .toThrow(UnauthorizedError);
    });

    it('should throw UnauthorizedError for token with wrong secret', async () => {
      // Crea un token con una chiave segreta diversa
      const tokenWithWrongSecret = jwt.sign(user,'wrong-secret-key');
      const authHeader = `Bearer ${tokenWithWrongSecret}`;

      await expect(processToken(authHeader))
        .rejects
        .toThrow(UnauthorizedError);
        
      await expect(processToken(authHeader))
        .rejects
        .toThrow(/invalid signature/);
    });
});