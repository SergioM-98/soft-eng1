import { Token as TokenDTO } from "@dto/Token";
import { User as UserDTO } from "@dto/User";
import { Network as NetworkDTO } from "@dto/Network";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import { UserDAO } from "@models/dao/UserDAO";
import { ErrorDTO } from "@models/dto/ErrorDTO";
import { UserType } from "@models/UserType";
import { Measurement as MeasurementDTO } from "@dto/Measurement";
import { Measurement as MeasurementDAO } from "@models/dao/Measurement"; // MeasurementDAO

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

export function mapUserDAOToDTO(userDAO: UserDAO): UserDTO {
  return createUserDTO(userDAO.username, userDAO.type);
}

export function createNetworkDTO(
  code: string,
  name: string,
  description: string
): NetworkDTO {
  return removeNullAttributes({
    code,
    name,
    description
  }) as NetworkDTO;
}

export function mapNetworkDAOToDTO(networkDAO: NetworkDAO): NetworkDTO {
  return createNetworkDTO(networkDAO.code, networkDAO.name, networkDAO.description);
}



//Measurement DTO
export function createMeasurementDTO(
  createdAt: string,
  value: number,
  isOutlier: boolean
): MeasurementDTO {
  return removeNullAttributes({
    createdAt,
    value,
    isOutlier
  }) as unknown as MeasurementDTO;
}
export function mapMeasurementDAOToDTO(measurementDAO: MeasurementDAO): MeasurementDTO {
  return createMeasurementDTO(
    (measurementDAO.createdAt as any) instanceof Date
      ? ((measurementDAO.createdAt as unknown) as Date).toISOString()
      : String(measurementDAO.createdAt),
    measurementDAO.value,
    measurementDAO.isOutlier
  );
}

//Measurements DTO
export function createMeasurementsDTO(
  startDate: string,
  endDate: string,
  mean: number,
  variance: number,
  upperThreshold: number,
  lowerThreshold: number
): MeasurementDTO {
  return removeNullAttributes({
    startDate,
    endDate,
    mean,
    variance,
    upperThreshold,
    lowerThreshold
  }) as MeasurementDTO;
}

// Update the parameter type to any or a suitable interface/type that includes the required properties
export function mapMeasurementsDAOToDTO(measurementsDAO: any): MeasurementDTO {
  return createMeasurementsDTO(
    measurementsDAO.startDate,
    measurementsDAO.endDate,
    measurementsDAO.mean,
    measurementsDAO.variance,
    measurementsDAO.upperThreshold,
    measurementsDAO.lowerThreshold
  );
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
