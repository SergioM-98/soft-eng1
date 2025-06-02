import { MeasurementDAO } from "@models/dao/MeasurementDAO";
import { AppDataSource } from "@database";
import { Repository, Between } from "typeorm";
import { throwBadRequestIfMissingFields } from "@utils";




export class MeasurementRepository {
  private repo: Repository<MeasurementDAO>;
  

  constructor() {
    this.repo = AppDataSource.getRepository(MeasurementDAO);
  }

  //Salvo in measurement, get/store - non le chiamo cosi ma sono cosi
  async saveMeasurements(
    measurements: any[],
    measurementsId: number
  ): Promise<void[]> {
    measurements.forEach(entry => {
      throwBadRequestIfMissingFields(
        entry,
        (item) => item !== null && item !== undefined,
        ["createdAt", "value"]
      );
    });

     return Promise.all (measurements.map(async (entry) => { await this.repo.save({
      measurementId: entry.measurementId,
      createdAt: entry.createdAt,
      value: entry.value,
      measurements: { measurementsId: measurementsId }
    })}));
 
  }
  
  async getMeasurementsByID(
    measurementsId: number
  )
  : Promise<MeasurementDAO[]> {
    return this.repo.find({ where : {measurements:{measurementsId:measurementsId} }, relations: ["measurements", "measurements.sensor"] });
  }
}