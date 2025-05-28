import * as userController from "@controllers/userController";
import { UserDAO } from "@dao/UserDAO";
import { UserType } from "@models/UserType";
import { UserRepository } from "@repositories/UserRepository";

jest.mock("@repositories/UserRepository");

describe("UserController integration", () => {
  
  
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("get All Users: mapperService integration", async () => {
    const fakeUsers: UserDAO[] = [
      {
        username: "user1",
        password: "pass1",
        type: UserType.Operator
      },
      {
        username: "user2",
        password: "pass2",
        type: UserType.Admin
      }
    ];

    const expectedDTOs = fakeUsers.map(user => ({
      username: user.username,
      type: user.type
    }));

    (UserRepository as jest.Mock).mockImplementation(() => ({
      getAllUsers: jest.fn().mockResolvedValue(fakeUsers)
    }));

    const result = await userController.getAllUsers();
    expect(result).toEqual(expectedDTOs);
    result.forEach(user => {
      expect(user).not.toHaveProperty("password");
    });
  });

  it("create User", async () => {
    const fakeUserDAO: UserDAO = {
      username: "newuser",
      password: "newpass",
      type: UserType.Viewer
    };

    const createUserMock = jest.fn().mockResolvedValue(fakeUserDAO);
    (UserRepository as jest.Mock).mockImplementation(() => ({
      createUser: createUserMock
    }));
    const userDTO = {
      username: fakeUserDAO.username,
      password: fakeUserDAO.password,
      type: fakeUserDAO.type
    };


    await userController.createUser(userDTO);
    expect(UserRepository).toHaveBeenCalled();
    expect(createUserMock).toHaveBeenCalledWith(
      userDTO.username,
      userDTO.password,
      userDTO.type
    );
  });

  it("delete User", async () => {
    const deleteUserMock = jest.fn().mockResolvedValue(undefined);
    (UserRepository as jest.Mock).mockImplementation(() => ({
      deleteUser: deleteUserMock
    }));

    await userController.deleteUser("testuser");

    expect(UserRepository).toHaveBeenCalled();
    expect(deleteUserMock).toHaveBeenCalledWith("testuser");
  });

  

  it("get User: mapperService integration", async () => {
    const fakeUserDAO: UserDAO = {
      username: "testuser",
      password: "secret",
      type: UserType.Operator
    };

    const expectedDTO = {
      username: fakeUserDAO.username,
      type: fakeUserDAO.type
    };

    (UserRepository as jest.Mock).mockImplementation(() => ({
      getUserByUsername: jest.fn().mockResolvedValue(fakeUserDAO)
    }));

    const result = await userController.getUser("testuser");

    expect(result).toEqual({
      username: expectedDTO.username,
      type: expectedDTO.type
    });
    expect(result).not.toHaveProperty("password");
  });

});
