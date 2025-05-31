import {Sensor as SensorDTO} from "@dto/Sensor";
import {SensorRepository} from "@repositories/SensorRepository";
import {mapSensorDAOToDTO} from "@services/mapperService";
import {checkGatewayExistence, checkNetworkExistence} from "@services/validationService";

export async function getAllSensors(networkCode: string, gatewayMac: string): Promise<SensorDTO[]> {
  
  await checkGatewayExistence(networkCode, gatewayMac);
  await checkNetworkExistence(networkCode);
  const sensorRepo = new SensorRepository();
  return (await sensorRepo.getAllSensors(networkCode, gatewayMac)).map(mapSensorDAOToDTO);
}

export async function getSensor(macAddress: string, gatewayMac: string, networkCode: string): Promise<SensorDTO> {
  await checkGatewayExistence(networkCode, gatewayMac);
  await checkNetworkExistence(networkCode);
  const sensorRepo = new SensorRepository();
  return mapSensorDAOToDTO(await sensorRepo.getSensorByMacAddress(macAddress,gatewayMac));
}
export async function createSensor(sensorDto: SensorDTO, gatewayMac: string, networkCode: string): Promise<void> {
  await checkGatewayExistence(networkCode, gatewayMac);
  await checkNetworkExistence(networkCode);  
  const sensorRepo = new SensorRepository();
  await sensorRepo.createSensor(
    sensorDto.name,
    sensorDto.macAddress,
    sensorDto.description,
    sensorDto.variable,
    sensorDto.unit,
    gatewayMac
  );
}
export async function updateSensor(macAddress: string, sensorDto:SensorDTO, gatewayMac: string, networkCode: string): Promise<void> {
  await checkGatewayExistence(networkCode, gatewayMac);
  await checkNetworkExistence(networkCode);
  const sensorRepo = new SensorRepository();
  await sensorRepo.updateSensor(
    macAddress,
    sensorDto.macAddress,
    sensorDto.name,
    sensorDto.description,
    sensorDto.variable,
    sensorDto.unit,
    gatewayMac
  );
}
export async function deleteSensor(macAddress: string, gatewayMac: string, networkCode: string): Promise<void> {
  await checkGatewayExistence(networkCode, gatewayMac);
  await checkNetworkExistence(networkCode);
  const sensorRepo = new SensorRepository();
  await sensorRepo.deleteSensor(macAddress, gatewayMac);
}