import * as networkController from "@controllers/networkController";
import { NetworkDAO } from "@dao/NetworkDAO";
import { NetworkRepository } from "@repositories/NetworkRepository";
import { NetworkType } from "@models/NetworkType";

jest.mock("@repositories/NetworkRepository");

describe("NetworkController integration", () => {
  it("get Network: mapperService integration", async () => {
    const fakeNetworkDAO: NetworkDAO = {
      code: "network1",
      name: "Test Network",
      description: "A test network",
      gateways: []
    };

    const expectedDTO = {
      code: fakeNetworkDAO.code,
      name: fakeNetworkDAO.name,
      description: fakeNetworkDAO.description
    };

    (NetworkRepository as jest.Mock).mockImplementation(() => ({
      getNetworkByCode: jest.fn().mockResolvedValue(fakeNetworkDAO)
    }));

    const result = await networkController.getNetworkByCode("network1");

    expect(result).toEqual(expectedDTO);
  });
});