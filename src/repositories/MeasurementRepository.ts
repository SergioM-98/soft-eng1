import { MeasurementDAO } from "@models/dao/MeasurementDAO";
import { AppDataSource } from "@database";
import { Repository, Between } from "typeorm";
import { throwBadRequestIfMissingFields } from "@utils";
import { MeasurementsDAO } from "@models/dao/MeasurementsDAO";



export class MeasurementRepository {
  private repo: Repository<MeasurementDAO>;
  

  constructor() {
    this.repo = AppDataSource.getRepository(MeasurementDAO);
  }

  //Salvo in measurement, get/store - non le chiamo cosi ma sono cosi
  async saveMeasurements(
    measurements: MeasurementDAO[]
  ): Promise<void> {
    measurements.forEach(entry => {
      throwBadRequestIfMissingFields(
        entry,
        (item) => item !== null && item !== undefined,
        ["createdAt", "value"]
      );
    });

    const toSave = measurements.map(entry => ({
      measurementId: entry.measurementId,
      createdAt: entry.createdAt,
      value: entry.value,
      
    }));

    await this.repo.save(toSave);
  }
  
  async findMeasurementsByID(
    measurementsId: number
  )
  : Promise<MeasurementDAO[]> {
    return this.repo.find({ where : {measurements:{measurementsId:measurementsId} } });
  }
}