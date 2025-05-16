import {Sensor as SensorDTO} from "@dto/Sensor";
import {SensorRepository} from "@repositories/SensorRepository";
import {mapSensorDAOToDTO} from "@services/mapperService";


export async function getAllSensors(): Promise<SensorDTO[]> {
  const sensorRepo = new SensorRepository();
  return (await sensorRepo.getAllSensors()).map(mapSensorDAOToDTO);
}
export async function getSensor(macAddress: string): Promise<SensorDTO> {
  const sensorRepo = new SensorRepository();
  return mapSensorDAOToDTO(await sensorRepo.getSensorByMacAddress(macAddress));
}
export async function createSensor(sensorDto: SensorDTO): Promise<void> {
  const sensorRepo = new SensorRepository();
  await sensorRepo.createSensor(
    sensorDto.name,
    sensorDto.macAddress,
    sensorDto.description,
    sensorDto.variable,
    sensorDto.unit
  );
}
export async function updateSensor(macAddress: string, sensorDto:SensorDTO): Promise<void> {
  const sensorRepo = new SensorRepository();
  await sensorRepo.updateSensor(
    macAddress,
    sensorDto.macAddress,
    sensorDto.name,
    sensorDto.description,
    sensorDto.variable,
    sensorDto.unit
  );
}
export async function deleteSensor(macAddress: string): Promise<void> {
  const sensorRepo = new SensorRepository();
  await sensorRepo.deleteSensor(macAddress);
}