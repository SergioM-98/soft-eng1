import { SensorRepository } from "@repositories/SensorRepository";
import { GatewayRepository } from "@repositories/GatewayRepository";
import { NetworkRepository } from "@repositories/NetworkRepository";


export async function checkSensorExistence(sensorMacAddress: string, gatewayMac: string): Promise<void> {
  const sensorRepo = new SensorRepository();
  await sensorRepo.getSensorByMacAddress(sensorMacAddress, gatewayMac);
}

export async function checkGatewayExistence(networkCode: string, gatewayMacAddress: string): Promise<void> {
  const gatewayRepo = new GatewayRepository();
  await gatewayRepo.getGatewayByMacAddress(networkCode, gatewayMacAddress);
}
export async function checkNetworkExistence(networkCode: string): Promise<void> {
  const networkRepo = new NetworkRepository();
  await networkRepo.getNetworkByCode(networkCode);
}