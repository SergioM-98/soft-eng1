import { MeasurementDAO } from "@models/dao/MeasurementDAO";
import { AppDataSource } from "@database";
import { Repository, Between } from "typeorm";
import { throwBadRequestIfMissingFields } from "@utils";

export class MeasurementsRepository {
  private repo: Repository<MeasurementDAO>;

  constructor() {
    this.repo = AppDataSource.getRepository(MeasurementDAO);
  }

  async saveMeasurements(
    networkCode: string,
    gatewayMac: string,
    sensorMac: string,
    measurements: any[]
  ): Promise<MeasurementDAO[]> {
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
  ): Promise<MeasurementDAO[]> {
    const where: any = { networkCode, gatewayMac, sensorMacAddress: sensorMac };
    if (startDate && endDate) {
      where.createdAt = Between(startDate, endDate);
    }
    return this.repo.find({ where });
  }

  async getMeasurementsBySensor(
    networkCode: string,
    gatewayMac: string,
    sensorMac: string,
    startDate?: string,
    endDate?: string
  ): Promise<MeasurementDAO[]> {
    return this.findMeasurementsBySensor(networkCode, gatewayMac, sensorMac, startDate, endDate);
  }

  async findMeasurementsByNetwork(
    networkCode: string,
    sensorMacs?: string,
    startDate?: string,
    endDate?: string
  ): Promise<MeasurementDAO[]> {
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

  async getStatsBySensor(
    networkCode: string,
    gatewayMac: string,
    sensorMac: string,
    startDate?: string,
    endDate?: string
  ): Promise<any> {
    const where: any = { networkCode, gatewayMac, sensorMacAddress: sensorMac };
    if (startDate && endDate) {
      where.createdAt = Between(startDate, endDate);
    }
    const measurements = await this.repo.find({ where });

    if (!measurements.length) {
      return {
        count: 0,
        mean: null,
        variance: null,
        min: null,
        max: null,
      };
    }

    const values = measurements.map(m => m.value);
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const variance = values.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / values.length;
    const min = Math.min(...values);
    const max = Math.max(...values);

    return {
      count: values.length,
      mean,
      variance,
      min,
      max,
    };
  }

  async getOutliersBySensor(
    networkCode: string,
    gatewayMac: string,
    sensorMac: string,
    startDate?: string,
    endDate?: string
  ): Promise<any[]> {
    const where: any = { networkCode, gatewayMac, sensorMacAddress: sensorMac, isOutlier: true };
    if (startDate && endDate) {
      where.createdAt = Between(startDate, endDate);
    }
    return this.repo.find({ where });
  }

  async getMeasurementsByNetwork(
    networkCode: string,
    sensorMacs?: string,
    startDate?: string,
    endDate?: string
  ): Promise<MeasurementDAO[]> {
    const where: any = { networkCode };
    if (sensorMacs) where.sensorMacAddress = sensorMacs;
    if (startDate && endDate) where.createdAt = Between(startDate, endDate);
    return this.repo.find({ where });
  }

  async getStatsByNetwork(
    networkCode: string,
    sensorMacs?: string,
    startDate?: string,
    endDate?: string
  ): Promise<any[]> {
    const sensors = sensorMacs ? sensorMacs.split(",") : [];
    const results = [];
    for (const sensorMac of sensors) {
      results.push(
        await this.getStatsBySensor(networkCode, "", sensorMac, startDate, endDate)
      );
    }
    return results;
  }

  async getOutliersByNetwork(
    networkCode: string,
    sensorMacs?: string,
    startDate?: string,
    endDate?: string
  ): Promise<any[]> {
    const sensors = sensorMacs ? sensorMacs.split(",") : [];
    let outliers: any[] = [];
    for (const sensorMac of sensors) {
      const sensorOutliers = await this.getOutliersBySensor(networkCode, "", sensorMac, startDate, endDate);
      outliers = outliers.concat(sensorOutliers);
    }
    return outliers;
  }
}