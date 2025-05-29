import * as authController from "@controllers/authController";
import { UserDAO } from "@dao/UserDAO";
import { UserType } from "@models/UserType";
import { UserRepository } from "@repositories/UserRepository";




jest.mock("@repositories/UserRepository");

beforeEach(() => {
    jest.clearAllMocks();
    });

describe("AuthController integration", () => {

    it("get Token: authService, mapperService", async () => {
        const fakeUserDAO: UserDAO = {
            username: "testuser",
            password: "testpass",
            type: UserType.Operator
        };

        (UserRepository as jest.Mock).mockImplementation(() => ({
            getUserByUsername: jest.fn().mockResolvedValue(fakeUserDAO),
        }));

        const userDTO = {
            username: fakeUserDAO.username,
            password: fakeUserDAO.password
        };

        const result = await authController.getToken(userDTO);
        expect(result.token).toBeDefined();
        expect(result).toHaveProperty("token");


    });

    it("get Token: invalid password, generate UnauthorizedError: integration authService, mapperService", async () => {
        const fakeUserDAO: UserDAO = {
            username: "testuser",
            password: "testpass",
            type: UserType.Operator
        };

        (UserRepository as jest.Mock).mockImplementation(() => ({
            getUserByUsername: jest.fn().mockResolvedValue(fakeUserDAO),
        }));

        const userDTO = {
            username: fakeUserDAO.username,
            password: "wrongpass"
        };

        await expect(authController.getToken(userDTO)).rejects.toThrow("Invalid password");
    });
});