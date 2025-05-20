import { NetworkDAO } from "@models/dao/NetworkDAO";
import { AppDataSource } from "@database";
import { Repository } from "typeorm";
import { findOrThrowNotFound, throwBadRequestIfMissingFields, throwConflictIfFound } from "@utils";
import { get } from "http";

export class NetworkRepository {
  private repo: Repository<NetworkDAO>;

  constructor() {
    this.repo = AppDataSource.getRepository(NetworkDAO);
  }

  getAllNetworks(): Promise<NetworkDAO[]> {
      return this.repo.find({ relations: ["gateways", "gateways.sensors"] });
  }

  async createNetwork(
      code: string,
      name: string,
      description: string
    ): Promise<NetworkDAO> {

      // Check if networkCode already exists
      throwConflictIfFound(
        await this.repo.find({ where: { code } }),
        () => true,
        `Entity with code '${code}' already exists`
      );

      // Check if any required fields is missing
      throwBadRequestIfMissingFields(
        {code, name, description},
        (item) => item !== null && item !== undefined,
        ["code", "name", "description"],
      );

    return this.repo.save({
      name: name,
      code: code,
      description: description
    });
  }

  async getNetworkByCode(code: string): Promise<NetworkDAO> {

    // Check if networkCode already exists
    return findOrThrowNotFound(
      await this.repo.find({ where: { code }, relations: ["gateways", "gateways.sensors"] }),
      () => true,
      `Entity not found`
    ); 
  }

  async deleteNetwork(code: string): Promise<void> {
    const network = await this.getNetworkByCode(code);
    await this.repo.remove(network);
  }

  async updateNetwork(
    code: string,
    name: string,
    description: string,
    currentCode: string
  ): Promise<void> {

    // Check if any required fields is missing
    throwBadRequestIfMissingFields(
      {code, name, description},
      (item) => item !== null && item !== undefined,
      ["code", "name", "description"],
    );

    // Check if current networkCode exists
    await this.getNetworkByCode(currentCode)

    // Check if new code already exists
    if (currentCode !== code) {
      throwConflictIfFound(
        await this.repo.find({ where: { code } }),
        () => true,
        `Entity with code '${code}' already exists`
      );
    }

    // Update network
    await this.repo.update({ code: currentCode}, {
      code: code,
      name: name,
      description: description,
    });
  }
}
