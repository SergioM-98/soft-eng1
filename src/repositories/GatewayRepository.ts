import { AppDataSource } from "@database";
import { Repository } from "typeorm";
import { GatewayDAO } from "@dao/GatewayDAO";
import { findOrThrowNotFound, throwConflictIfFound, throwBadRequestIfMissingFields } from "@utils";
import { NetworkDAO } from "@models/dao/NetworkDAO";

export class GatewayRepository {
    private repo: Repository<GatewayDAO>;
    private networkRepo: Repository<NetworkDAO>;

    constructor() {
        this.repo = AppDataSource.getRepository(GatewayDAO);
        this.networkRepo = AppDataSource.getRepository(NetworkDAO);
    }

    async getAllGateways(networkCode: string): Promise<GatewayDAO[]> {

        const network = findOrThrowNotFound(
            await this.networkRepo.find({ where: { code: networkCode } }),
            () => true,
            `Network with code '${networkCode}' not found`
        );

        return this.repo.find({where: {network: network}});
    }
    
    async getGatewayByMacAddress(networkCode: string, macAddress: string): Promise<GatewayDAO> {
        
        const network = findOrThrowNotFound(
            await this.networkRepo.find({ where: { code: networkCode } }),
            () => true,
            `Network with code '${networkCode}' not found`
        );

        return findOrThrowNotFound(
            await this.repo.find({ where: { macAddress: macAddress, network: network } }),
            () => true,
            `Gateway with MAC address '${macAddress}' not found`
        );
    }

    async createGateway(networkCode: string, macAddress: string, name: string, description: string): 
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

        const network = findOrThrowNotFound(
            await this.networkRepo.find({ where: { code: networkCode } }),
            () => true,
            `Network with code '${networkCode}' not found`
        );

        return this.repo.save({
            macAddress: macAddress,
            name: name,
            description: description,
            network: network
        });
    }

    async updateGateway(networkCode: string,macAddressParams: string, macAddressBody: string, name: string, description: string):
        Promise<GatewayDAO> {
            throwBadRequestIfMissingFields(
                {macAddressBody, name, description}, // Checks if any of the fields are missing
                (item) => item !== null && item !== undefined, // Checks if the item is not null or undefined
                ["macAddressBody", "name", "description"] // Required fields
            );
            
            const network = findOrThrowNotFound(
                    await this.networkRepo.find({ where: { code: networkCode } }),
                    () => true,
                    `Network with code '${networkCode}' not found`
            );

            // Add network param
            const gateway = await this.getGatewayByMacAddress(networkCode, macAddressParams);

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

            return this.getGatewayByMacAddress(networkCode, macAddressBody);
    }

    async deleteGateway(networkCode: string, macAddress: string): Promise<void> {
        await this.repo.remove(await this.getGatewayByMacAddress(networkCode, macAddress));
    }
}