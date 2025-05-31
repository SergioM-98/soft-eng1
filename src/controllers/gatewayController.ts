import {Gateway as GatewayDTO} from "@models/dto/Gateway";
import {GatewayRepository} from "@repositories/GatewayRepository";
import {mapGatewayDAOToDTO} from "@services/mapperService";
import {checkNetworkExistence} from "@services/validationService";

export async function getAllGateways(networkCode: string): Promise<GatewayDTO[]> {
    
    await checkNetworkExistence(networkCode);
    const gatewayRepo = new GatewayRepository();
    return(await gatewayRepo.getAllGateways(networkCode)).map(mapGatewayDAOToDTO);
}

export async function createGateway(networkCode: string, gatewayDto: GatewayDTO): Promise<void> {
    
    await checkNetworkExistence(networkCode);
    const gatewayRepo = new GatewayRepository();
    await gatewayRepo.createGateway(networkCode, gatewayDto.macAddress, gatewayDto.name, gatewayDto.description);
}

export async function getGatewayByMacAddress(networkCode: string, macAddress: string): Promise<GatewayDTO> {
    
    await checkNetworkExistence(networkCode);
    const gatewayRepository = new GatewayRepository();
    return mapGatewayDAOToDTO(await gatewayRepository.getGatewayByMacAddress(networkCode, macAddress));
}

export async function updateGateway(networkCode: string,macAddressParams: string,gatewayDto: GatewayDTO): Promise<void> {
    
    await checkNetworkExistence(networkCode);
    const gatewayRepo = new GatewayRepository();
    await gatewayRepo.updateGateway(networkCode,macAddressParams,gatewayDto.macAddress, gatewayDto.name, gatewayDto.description);
}

export async function deleteGateway(networkCode: string,macAddress: string): Promise<void> {
    
    await checkNetworkExistence(networkCode);
    const gatewayRepo = new GatewayRepository();
    await gatewayRepo.deleteGateway(networkCode, macAddress);
}

