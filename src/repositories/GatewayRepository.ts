import { AppDataSource } from "@database";
import { Repository } from "typeorm";
import { GatewayDAO } from "@dao/GatewayDAO";
import { findOrThrowNotFound, throwConflictIfFound, throwBadRequestIfMissingFields } from "@utils";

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
        throwBadRequestIfMissingFields(
            {macAddress, name, description}, // Checks if any of the fields are missing
            (item) => item !== null && item !== undefined, // Checks if the item is not null or undefined
            ["macAddress", "name", "description"], // Required fields
        );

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
            throwBadRequestIfMissingFields(
                {macAddressBody, name, description}, // Checks if any of the fields are missing
                (item) => item !== null && item !== undefined, // Checks if the item is not null or undefined
                ["macAddressBody", "name", "description"] // Required fields
            );
            
            const gateway = await this.getGatewayByMacAddress(macAddressParams);

            if(macAddressBody === ""){
                macAddressBody = gateway.macAddress;
            } 
            
            if(name === ""){
                name = gateway.name;
            } 
            
            if(description === ""){
                description = gateway.description;
            } 

            await this.repo.update(gateway.macAddress, {
                macAddress: macAddressBody,
                name: name,
                description: description
            });

            return this.getGatewayByMacAddress(macAddressBody);
    }

    async deleteGateway(macAddress: string): Promise<void> {
        await this.repo.remove(await this.getGatewayByMacAddress(macAddress));
    }
}