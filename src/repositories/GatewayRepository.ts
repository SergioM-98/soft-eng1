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

        return this.repo.find({where: {network: {code: networkCode}}, relations:{sensors: true}});
    }
    
    async getGatewayByMacAddress(networkCode: string, macAddress: string): Promise<GatewayDAO> {
    
        return findOrThrowNotFound(
            await this.repo.find({ where: {macAddress: macAddress, network: {code: networkCode}}, relations:{sensors: true}}), 
            () => true,
            `Gateway with MAC address '${macAddress}' not found`
        );
    }

    async createGateway(networkCode: string, macAddress: string, name: string, description: string): 
    Promise<GatewayDAO> {

        macAddress = macAddress ? macAddress.trim() : macAddress;
        throwBadRequestIfMissingFields(
            {macAddress, name, description}, // Checks if any of the fields are missing
            (item) => item !== null && item !== undefined, // Checks if the item is not null or undefined
            ["macAddress"], // Required fields
        );

        throwConflictIfFound(
            await this.repo.find({ where: { macAddress } }),
            () => true,
            `Gateway with MAC address '${macAddress}' already exists`
        );

        return this.repo.save({
            macAddress: macAddress,
            name: name,
            description: description,
            network: {code: networkCode}
        });
    }

    async updateGateway(networkCode: string,macAddressParams: string, macAddressBody: string, name: string, description: string):
        Promise<GatewayDAO> {
            macAddressBody = macAddressBody? macAddressBody.trim() : macAddressBody;
            // Add network param
            const gateway = await this.getGatewayByMacAddress(networkCode, macAddressParams);

            if(macAddressBody !== undefined && macAddressBody !== null && macAddressBody !== ""){
                throwConflictIfFound(
                    await this.repo.find({ where: { macAddress: macAddressBody, network: {code: networkCode} } }),
                    () => true,
                    `Gateway with MAC address '${macAddressBody}' already exists`
                );
            }

            if(macAddressBody === "" || macAddressBody === null || macAddressBody === undefined){
                macAddressBody = gateway.macAddress;
            } 
            
            if(name === "" || name === null || name === undefined){
                name = gateway.name;
            } 
            
            if(description === "" || description === null || description === undefined){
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