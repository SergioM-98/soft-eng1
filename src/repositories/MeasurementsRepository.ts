import { Measurement } from "@models/dao/Measurement";
import { AppDataSource } from "@database";
import { Repository, Between } from "typeorm";
import { throwBadRequestIfMissingFields } from "@utils";

export class MeasurementsRepository {
  private repo: Repository<Measurement>;

  constructor() {
    this.repo = AppDataSource.getRepository(Measurement);
  }

  async saveMeasurements(
    networkCode: string,
    gatewayMac: string,
    sensorMac: string,
    measurements: any[]
  ): Promise<Measurement[]> {
    measurements.forEach(entry => {
      throwBadRequestIfMissingFields(
        entry,
        (item) => item !== null && item !== undefined,
        ["createdAt", "value"]
      );
    });

    const toSave = measurements.map(entry => ({
      networkCode,
      gatewayMac,
      sensorMacAddress: sensorMac,
      createdAt: entry.createdAt,
      value: entry.value,
      isOutlier: false,
    }));

    return this.repo.save(toSave);
  }

  async findMeasurementsBySensor(
    networkCode: string,
    gatewayMac: string,
    sensorMac: string,
    startDate?: string,
    endDate?: string
  ): Promise<Measurement[]> {
    const where: any = { networkCode, gatewayMac, sensorMacAddress: sensorMac };
    if (startDate && endDate) {
      where.createdAt = Between(startDate, endDate);
    }
    return this.repo.find({ where });
  }

  async findMeasurementsByNetwork(
    networkCode: string,
    sensorMacs?: string,
    startDate?: string,
    endDate?: string
  ): Promise<Measurement[]> {
    let query = this.repo
      .createQueryBuilder("m")
      .where("m.networkCode = :networkCode", { networkCode });

    if (startDate && endDate) {
      query = query.andWhere("m.createdAt BETWEEN :start AND :end", { start: startDate, end: endDate });
    }
    if (sensorMacs) {
      const macList = sensorMacs.split(",");
      query = query.andWhere("m.sensorMacAddress IN (:...macList)", { macList });
    }
    return query.getMany();
  }
}