import { MeasurementsRepository } from "@repositories/MeasurementsRepository";
import { mapMeasurementDAOToDTO } from "@services/mapperService";
import { checkGatewayExistence, checkNetworkExistence, checkSensorExistence } from "@services/validationService";

const repo = () => new MeasurementsRepository();

// Salva misurazioni
export async function storeMeasurements(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string,
  body: any
): Promise<void> {
  await checkNetworkExistence(networkCode);
  await checkGatewayExistence(networkCode, gatewayMac);
  await checkSensorExistence(sensorMac, gatewayMac);
  await repo().saveMeasurements(networkCode, gatewayMac, sensorMac, body);
}

// Ottieni misurazioni per sensore
export async function getMeasurementsBySensor(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string,
  startDate?: string,
  endDate?: string
): Promise<any> {
  await checkNetworkExistence(networkCode);
  await checkGatewayExistence(networkCode, gatewayMac);
  await checkSensorExistence(sensorMac, gatewayMac);
  return await repo().getMeasurementsBySensor(networkCode, gatewayMac, sensorMac, startDate, endDate);
}

// Statistiche per sensore
export async function getStatsBySensor(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string,
  startDate?: string,
  endDate?: string
): Promise<any> {
  await checkNetworkExistence(networkCode);
  await checkGatewayExistence(networkCode, gatewayMac);
  await checkSensorExistence(sensorMac, gatewayMac);
  return await repo().getStatsBySensor(networkCode, gatewayMac, sensorMac, startDate, endDate);
}

// Outlier per sensore
export async function getOutliersBySensor(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string,
  startDate?: string,
  endDate?: string
): Promise<any> {
  await checkNetworkExistence(networkCode);
  await checkGatewayExistence(networkCode, gatewayMac);
  await checkSensorExistence(sensorMac, gatewayMac);
  return await repo().getOutliersBySensor(networkCode, gatewayMac, sensorMac, startDate, endDate);
}

// Misurazioni per network
export async function getMeasurementsByNetwork(
  networkCode: string,
  sensorMacs?: string,
  startDate?: string,
  endDate?: string
): Promise<any[]> {
  await checkNetworkExistence(networkCode);
  await checkSensorExistence(sensorMacs, networkCode);
  await checkGatewayExistence(networkCode, sensorMacs);
  return await repo().getMeasurementsByNetwork(networkCode, sensorMacs, startDate, endDate);
}

// Statistiche per network
export async function getStatsByNetwork(
  networkCode: string,
  sensorMacs?: string,
  startDate?: string,
  endDate?: string
): Promise<any[]> {
  await checkNetworkExistence(networkCode);
  await checkSensorExistence(sensorMacs, networkCode);
  await checkGatewayExistence(networkCode, sensorMacs);
  return await repo().getStatsByNetwork(networkCode, sensorMacs, startDate, endDate);
}

// Outlier per network
export async function getOutliersByNetwork(
  networkCode: string,
  sensorMacs?: string,
  startDate?: string,
  endDate?: string
): Promise<any[]> {
  await checkNetworkExistence(networkCode);
  await checkSensorExistence(sensorMacs, networkCode);
  await checkGatewayExistence(networkCode, sensorMacs);
  return await repo().getOutliersByNetwork(networkCode, sensorMacs, startDate, endDate);
}