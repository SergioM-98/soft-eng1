import { Token as TokenDTO } from "@dto/Token";
import { User as UserDTO } from "@dto/User";
import { Network as NetworkDTO } from "@dto/Network";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import { Gateway as GatewayDTO} from "@models/dto/Gateway";
import { UserDAO } from "@models/dao/UserDAO";
import { ErrorDTO } from "@models/dto/ErrorDTO";
import { UserType } from "@models/UserType";
import { Sensor as SensorDTO } from "@models/dto/Sensor";
import { SensorDAO } from "@models/dao/SensorDAO";
import { GatewayDAO } from "@models/dao/GatewayDAO";

export function createErrorDTO(
  code: number,
  message?: string,
  name?: string
): ErrorDTO {
  return removeNullAttributes({
    code,
    name,
    message
  }) as ErrorDTO;
}

export function createTokenDTO(token: string): TokenDTO {
  return removeNullAttributes({
    token: token
  }) as TokenDTO;
}

export function createUserDTO(
  username: string,
  type: UserType,
  password?: string
): UserDTO {
  return removeNullAttributes({
    username,
    type,
    password
  }) as UserDTO;
}

/**
 * Creates a SensorDTO object by mapping the provided sensor properties and removing any null attributes.
 *
 * @param macAddress - The MAC address of the sensor.
 * @param name - The name of the sensor.
 * @param description - A description of the sensor.
 * @param variable - The variable measured by the sensor.
 * @param unit - The unit of measurement for the sensor's variable.
 * @returns A SensorDTO object with null attributes removed.
 */
export function createSensorDTO(
  macAddress: string,
  name: string,
  description: string,
  variable: string,
  unit: string
): SensorDTO {
  return removeNullAttributes({
    macAddress,
    name,
    description,
    variable,
    unit
  }) as SensorDTO;
}

export function createGatewayDTO(
  macAddress: string,
  name: string, 
  description: string,
  sensors?: SensorDAO[]
): GatewayDTO {
  return removeNullAttributes({
    macAddress,
    name,
    description,
    sensors: sensors ? sensors.map((sensor) => mapSensorDAOToDTO(sensor)) : undefined
  }) as GatewayDTO;
}

export function mapUserDAOToDTO(userDAO: UserDAO): UserDTO {
  return createUserDTO(userDAO.username, userDAO.type);
}

export function createNetworkDTO(
  code: string,
  name: string,
  description: string,
  gateways?: GatewayDAO[]
): NetworkDTO {
  return removeNullAttributes({
    code,
    name,
    description,
    gateways: gateways ? gateways.map((gateway) => mapGatewayDAOToDTO(gateway)) : undefined
  }) as NetworkDTO;
}

export function mapNetworkDAOToDTO(networkDAO: NetworkDAO): NetworkDTO {
  return createNetworkDTO(networkDAO.code, networkDAO.name, networkDAO.description, networkDAO.gateways);
}

export function mapSensorDAOToDTO(sensorDAO: SensorDTO): SensorDTO {
  return createSensorDTO( sensorDAO.macAddress, sensorDAO.name, sensorDAO.description, sensorDAO.variable, sensorDAO.unit ); 
}


export function mapGatewayDAOToDTO(gatewayDAO: any): any {
  return createGatewayDTO(gatewayDAO.macAddress, gatewayDAO.name, gatewayDAO.description, gatewayDAO.sensors);
}

function removeNullAttributes<T>(dto: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(dto).filter(
      ([_, value]) =>
        value !== null &&
        value !== undefined &&
        (!Array.isArray(value) || value.length > 0)
    )
  ) as Partial<T>;
}
