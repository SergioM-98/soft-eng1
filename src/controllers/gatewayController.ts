import {Gateway as GatewayDTO} from "@models/dto/Gateway";
import {GatewayRepository} from "@repositories/GatewayRepository";
import {mapGatewayDAOToDTO} from "@services/mapperService";

export async function getAllGateways(): Promise<GatewayDTO[]> {
    const gatewayRepo = new GatewayRepository();
    return(await gatewayRepo.getAllGateways()).map(mapGatewayDAOToDTO);
}

export async function createGateway(gatewayDto: GatewayDTO): Promise<void> {
    const gatewayRepo = new GatewayRepository();
    await gatewayRepo.createGateway(gatewayDto.macAddress, gatewayDto.name, gatewayDto.description);
}

export async function getGatewayByMacAddress(macAddress: string): Promise<GatewayDTO> {
    const gatewayRepository = new GatewayRepository();
    return mapGatewayDAOToDTO(await gatewayRepository.getGatewayByMacAddress(macAddress));
}

export async function updateGateway(macAddressParams,gatewayDto: GatewayDTO): Promise<void> {
    const gatewayRepo = new GatewayRepository();
    await gatewayRepo.updateGateway(macAddressParams,gatewayDto.macAddress, gatewayDto.name, gatewayDto.description);
}

export async function deleteGateway(macAddress: string): Promise<void> {
    const gatewayRepo = new GatewayRepository();
    await gatewayRepo.deleteGateway(macAddress);
}

