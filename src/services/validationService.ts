import { GatewayRepository } from "@repositories/GatewayRepository";
import { NetworkRepository } from "@repositories/NetworkRepository";
import { SensorRepository } from "@repositories/SensorRepository";

export async function checkSensorExistence(sensorMacAddress: string, gatewayMacAddress: string): Promise<void> {
  const sensorRepo = new SensorRepository();
  await sensorRepo.getSensorByMacAddress(sensorMacAddress, gatewayMacAddress);
};

export async function checkGatewayExistence(networkCode: string, gatewayMacAddress: string): Promise<void> {
  const gatewayRepo = new GatewayRepository();
  await gatewayRepo.getGatewayByMacAddress(networkCode, gatewayMacAddress);
}
export async function checkNetworkExistence(networkCode: string): Promise<void> {
  const networkRepo = new NetworkRepository();
  await networkRepo.getNetworkByCode(networkCode);
}