import { MeasurementsRepository } from "@repositories/MeasurementsRepository";
import { mapMeasurementDAOToDTO, mapMeasurementsDAOToDTO } from "@services/mapperService";
import { checkGatewayExistence, checkNetworkExistence, checkSensorExistence } from "@services/validationService";
import { computeStats } from "@utils";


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
  await repo().saveMeasurements(sensorMac, body);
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
  
  const measurements = await repo().getMeasurementsBySensor(sensorMac, startDate, endDate);
  const value = measurements.map((measurement) => measurement.value);
  const stats = computeStats(value, startDate, endDate);
 
  return mapMeasurementsDAOToDTO({sensorMac: sensorMac, stats, measurements});
}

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

  const measurements = await repo().getMeasurementsBySensor(sensorMac, startDate, endDate);
  const stats = computeStats(measurements.map((measurement) => measurement.value), startDate, endDate);
  
  return mapMeasurementsDAOToDTO({sensorMac, stats, measurements}).stats;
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
  const measurements = await repo().getMeasurementsBySensor(sensorMac, startDate, endDate);
  const value = measurements.map((measurement) => measurement.value);
  const stats = computeStats(value, startDate, endDate);
  const calculatedMeasurements = mapMeasurementsDAOToDTO({sensorMac, stats, measurements});
  if (measurements.length !== 0) {
    calculatedMeasurements.measurements = calculatedMeasurements.measurements.filter((measurement) => {
        if (measurement.isOutlier) {
          return measurement;
        }
      });
    }
  return calculatedMeasurements;
}
  


// Misurazioni per network
export async function getMeasurementsByNetwork(
  networkCode: string,
  startDate?: string,
  endDate?: string
): Promise<any[]> {
  await checkNetworkExistence(networkCode);
  const measurements = await repo().getMeasurementsByNetwork(networkCode, startDate, endDate);


  return await Promise.all(
    measurements.map(async (measurement) => {
      const sensorMac = measurement.sensor.macAddress;
      const gatewayMac = measurement.sensor.gateway.macAddress;
      return await getMeasurementsBySensor(networkCode, gatewayMac, sensorMac, startDate, endDate);
    }));
}

// Statistiche per network
export async function getStatsByNetwork(
  networkCode: string,
  startDate?: string,
  endDate?: string
): Promise<any[]> {
  await checkNetworkExistence(networkCode);
  const measurements = await repo().getMeasurementsByNetwork(networkCode, startDate, endDate);


  return await Promise.all(
    measurements.map(async (measurement) => {
      const sensorMac = measurement.sensor.macAddress;
      const gatewayMac = measurement.sensor.gateway.macAddress;
      const stats = await getStatsBySensor(networkCode, gatewayMac, sensorMac, startDate, endDate);
      return { sensorMacAddress:sensorMac , stats: stats };
    }));
}

// Outlier per network
export async function getOutliersByNetwork(
  networkCode: string,
  startDate?: string,
  endDate?: string
): Promise<any[]> {
  await checkNetworkExistence(networkCode);
  const measurements = await repo().getMeasurementsByNetwork(networkCode, startDate, endDate);


  return await Promise.all(
    measurements.map(async (measurement) => {
      const sensorMac = measurement.sensor.macAddress;
      const gatewayMac = measurement.sensor.gateway.macAddress;
      return await getOutliersBySensor(networkCode, gatewayMac, sensorMac, startDate, endDate);
    }));
}