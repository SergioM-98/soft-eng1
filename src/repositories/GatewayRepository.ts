import { AppDataSource } from "@database";
import { Repository } from "typeorm";
import { GatewayDAO } from "@dao/GatewayDAO";
import { findOrThrowNotFound, throwConflictIfFound } from "@utils";

export class GatewayRepository {
    private repo: Repository<GatewayDAO>;

    constructor() {
        this.repo = AppDataSource.getRepository(GatewayDAO);
    }

    getAllGateways(): Promise<GatewayDAO[]> {
        return this.repo.find();
    }

    async getGatewayByMacAddress(macAddress: string): Promise<GatewayDAO> {
        return findOrThrowNotFound(
            await this.repo.find({ where: { macAddress } }),
            () => true,
            `Gateway with MAC address '${macAddress}' not found`
        );
    }

    async createGateway(macAddress: string, name: string, description: string): 
    Promise<GatewayDAO> {
        throwConflictIfFound(
            await this.repo.find({ where: { macAddress } }),
            () => true,
            `Gateway with MAC address '${macAddress}' already exists`
        );

        return this.repo.save({
            macAddress: macAddress,
            name: name,
            description: description
        });
    }

    async updateGateway(macAddressParams: string, macAddressBody: string, name: string, description: string):
        Promise<GatewayDAO> {
            const gateway = await this.getGatewayByMacAddress(macAddressParams);

            gateway.macAddress = macAddressBody? macAddressBody : gateway.macAddress;
            gateway.name = name? name : gateway.name;
            gateway.description = description? description : gateway.description;

            macAddressParams != macAddressBody && this.deleteGateway(macAddressParams);

            return this.repo.save(gateway);
    }

    async deleteGateway(macAddress: string): Promise<void> {
        await this.repo.remove(await this.getGatewayByMacAddress(macAddress));
    }
}