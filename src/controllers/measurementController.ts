import { MeasurementsRepository } from "@repositories/MeasurementsRepository";
import { computeStats, filterOutliers, validateMeasurementsBody, throwBadRequestIfInvalidDate } from "@utils";
import { mapMeasurementDAOToDTO } from "@services/mapperService";

const repo = () => new MeasurementsRepository();

// Salva misurazioni
export async function storeMeasurements(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string,
  body: any
): Promise<void> {
  validateMeasurementsBody(body);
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
  const measurements = await repo().findMeasurementsBySensor(networkCode, gatewayMac, sensorMac, startDate, endDate);
  const values = measurements.map(m => m.value);
  return {
    sensorMac,
    stats: computeStats(values, startDate, endDate),
    measurements: measurements.map(mapMeasurementDAOToDTO),
  };
}

// Statistiche per sensore
export async function getStatsBySensor(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string,
  startDate?: string,
  endDate?: string
): Promise<any> {
  throwBadRequestIfInvalidDate(startDate, endDate);
  const measurements = await repo().findMeasurementsBySensor(networkCode, gatewayMac, sensorMac, startDate, endDate);
  return computeStats(measurements.map(m => m.value), startDate, endDate);
}

// Outlier per sensore
export async function getOutliersBySensor(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string,
  startDate?: string,
  endDate?: string
): Promise<any> {
  throwBadRequestIfInvalidDate(startDate, endDate);
  const measurements = await repo().findMeasurementsBySensor(networkCode, gatewayMac, sensorMac, startDate, endDate);
  const values = measurements.map(m => m.value);
  const stats = computeStats(values, startDate, endDate);
  return {
    sensorMac,
    stats,
    measurements: filterOutliers(measurements, stats).map(mapMeasurementDAOToDTO),
  };
}

// Misurazioni per network
export async function getMeasurementsByNetwork(
  networkCode: string,
  sensorMacs?: string,
  startDate?: string,
  endDate?: string
): Promise<any[]> {
  throwBadRequestIfInvalidDate(startDate, endDate);
  const results = await repo().findMeasurementsByNetwork(networkCode, sensorMacs, startDate, endDate);
  const grouped = results.reduce((acc, m) => {
    const key = (m as any).sensorMac;
    (acc[key] = acc[key] || []).push(m);
    return acc;
  }, {} as { [mac: string]: any[] });
  return Object.entries(grouped).map(([sensorMac, measures]) => ({
    sensorMac,
    stats: computeStats(measures.map((m: any) => m.value), startDate, endDate),
    measurements: measures.map(mapMeasurementDAOToDTO),
  }));
}

// Statistiche per network
export async function getStatsByNetwork(
  networkCode: string,
  sensorMacs?: string,
  startDate?: string,
  endDate?: string
): Promise<any[]> {
  throwBadRequestIfInvalidDate(startDate, endDate);
  const results = await repo().findMeasurementsByNetwork(networkCode, sensorMacs, startDate, endDate);
  const grouped = results.reduce((acc, m) => {
    const key = (m as any).sensorMac;
    (acc[key] = acc[key] || []).push(m);
    return acc;
  }, {} as { [mac: string]: any[] });
  return Object.entries(grouped).map(([sensorMac, measures]) => ({
    sensorMac,
    stats: computeStats(measures.map((m: any) => m.value), startDate, endDate),
  }));
}

// Outlier per network
export async function getOutliersByNetwork(
  networkCode: string,
  sensorMacs?: string,
  startDate?: string,
  endDate?: string
): Promise<any[]> {
  throwBadRequestIfInvalidDate(startDate, endDate);
  const results = await repo().findMeasurementsByNetwork(networkCode, sensorMacs, startDate, endDate);
  const grouped = results.reduce((acc, m) => {
    const key = (m as any).sensorMac;
    (acc[key] = acc[key] || []).push(m);
    return acc;
  }, {} as { [mac: string]: any[] });
  return Object.entries(grouped).map(([sensorMac, measures]) => {
    const values = measures.map((m: any) => m.value);
    const stats = computeStats(values, startDate, endDate);
    return {
      sensorMac,
      stats,
      measurements: filterOutliers(measures, stats).map(mapMeasurementDAOToDTO),
    };
  });
}