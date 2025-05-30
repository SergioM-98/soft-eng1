import { SensorDAO } from "@models/dao/SensorDAO";
import { MeasurementsRepository } from "@repositories/MeasurementsRepository";
import { NetworkRepository } from "@repositories/NetworkRepository";
import { SensorRepository } from "@repositories/SensorRepository";
import { mapMeasurementDAOToDTO, mapMeasurementsDAOToDTO } from "@services/mapperService";
import { checkGatewayExistence, checkNetworkExistence, checkSensorExistence } from "@services/validationService";
import { computeStats, parseStringArrayParam } from "@utils";


const repo = () => new MeasurementsRepository();
const networkRepo = () => new NetworkRepository();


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


  return mapMeasurementsDAOToDTO({ sensorMac: sensorMac, stats, measurements });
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

  return mapMeasurementsDAOToDTO({ sensorMac, stats, measurements }).stats;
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
  endDate?: string,
  sensorMacs?: string[]
): Promise<any[]> {
  await checkNetworkExistence(networkCode);

  const requiredMacs = parseStringArrayParam(sensorMacs);
  const network = await networkRepo().getNetworkByCode(networkCode);

  // Extract sensors and assign gateway reference manually
  let sensors: SensorDAO[] = network.gateways.flatMap((gateway) => {
    return gateway.sensors.map((sensor) => {
      sensor.gateway = gateway; // assign gateway back-reference
      return sensor;
    });
  });

  // Filter by macs if specified
  if (requiredMacs && requiredMacs.length > 0) {
    sensors = sensors.filter((sensor) =>
      requiredMacs.includes(sensor.macAddress)
    );
  }
  

  return await Promise.all(
    sensors.map(async (sensor) => {
      const sensorMac = sensor.macAddress;
      const gatewayMac = sensor.gateway.macAddress;
      return await getMeasurementsBySensor(networkCode, gatewayMac, sensorMac, startDate, endDate);
    }));
}

// Statistiche per network
export async function getStatsByNetwork(
  networkCode: string,
  startDate?: string,
  endDate?: string,
  sensorMacs?: string[]
): Promise<any[]> {
  await checkNetworkExistence(networkCode);
  const network = await networkRepo().getNetworkByCode(networkCode);
  const requiredMacs = parseStringArrayParam(sensorMacs);

  // Extract sensors and assign gateway reference manually
  let sensors: SensorDAO[] = network.gateways.flatMap((gateway) => {
    return gateway.sensors.map((sensor) => {
      sensor.gateway = gateway; // assign gateway back-reference
      return sensor;
    });
  });

  // Filter by macs if specified
  if (requiredMacs && requiredMacs.length > 0) {
    sensors = sensors.filter((sensor) =>
      requiredMacs.includes(sensor.macAddress)
    );
  }


  return await Promise.all(
    sensors.map(async (sensor) => {
      const sensorMac = sensor.macAddress;
      const gatewayMac = sensor.gateway.macAddress;
      const stats = await getStatsBySensor(networkCode, gatewayMac, sensorMac, startDate, endDate);
      return { sensorMacAddress: sensorMac, stats: stats };
    }));
}

// Outlier per network
export async function getOutliersByNetwork(
  networkCode: string,
  startDate?: string,
  endDate?: string,
  sensorMacs?: string[]
): Promise<any[]> {
  await checkNetworkExistence(networkCode);
   const network = await networkRepo().getNetworkByCode(networkCode);

  const requiredMacs = parseStringArrayParam(sensorMacs);

  // Extract sensors and assign gateway reference manually
  let sensors: SensorDAO[] = network.gateways.flatMap((gateway) => {
    return gateway.sensors.map((sensor) => {
      sensor.gateway = gateway; // assign gateway back-reference
      return sensor;
    });
  });

  // Filter by macs if specified
  if (requiredMacs && requiredMacs.length > 0) {
    sensors = sensors.filter((sensor) =>
      requiredMacs.includes(sensor.macAddress)
    );
  }

  return await Promise.all(
    sensors.map(async (sensor) => {
      const sensorMac = sensor.macAddress;
      const gatewayMac = sensor.gateway.macAddress;
      return await getOutliersBySensor(networkCode, gatewayMac, sensorMac, startDate, endDate);
    }));
}