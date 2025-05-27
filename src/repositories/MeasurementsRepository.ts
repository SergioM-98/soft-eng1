import { MeasurementsDAO } from "@models/dao/MeasurementsDAO";
import { AppDataSource } from "@database";
import { Repository, Between } from "typeorm";
import { findOrThrowNotFound, throwBadRequestIfInvalidDate, throwBadRequestIfMissingFields } from "@utils";
import { MeasurementRepository } from "./MeasurementRepository";
import { MeasurementDAO } from "@models/dao/MeasurementDAO";
import { debug } from "console";



export class MeasurementsRepository {
private repo: Repository<MeasurementsDAO>;

constructor() {
    this.repo = AppDataSource.getRepository(MeasurementsDAO);
}

async saveMeasurements(
    //Controllo che esiste un sansorMAC, collegato a Measurements, che è collegato a Measurement
    sensorMac: string,
    measurements: MeasurementDAO[] 
): Promise<void> {
    measurements.forEach(entry => {
        throwBadRequestIfMissingFields(
            entry,
            (item) => item !== null && item !== undefined,
            ["createdAt", "value"]
        );
    });

    // Faccio il controllo che esiste un sansorMAC, collegato a Measurements
        let sensor = await this.repo.findOne({
        where: { sensor: {macAddress: sensorMac }}});
        
        if (!sensor) {
            sensor = await this.repo.save({
                sensor: { macAddress: sensorMac } });
        }
        
        //chiamo il salvataggio di measurements
        const measurementRepo = new MeasurementRepository();
        await measurementRepo.saveMeasurements(measurements, sensor.measurementsId);
}

async getMeasurementsBySensor(
    sensorMac: string,
    startDate?: string,
    endDate?: string
): Promise<MeasurementDAO[]> {
        throwBadRequestIfMissingFields(
            // Faccio il controllo che esiste un sansorMAC, collegato a Measurements
            { sensorMac },
            (item) => item !== null && item !== undefined,
            ["sensorMac"]);
        throwBadRequestIfInvalidDate(
            startDate, endDate);
            const measurementRepo = new MeasurementRepository();
            const measurementsObj = findOrThrowNotFound( 
                await this.repo.find({where: { sensor: { macAddress: sensorMac }}, relations: {singleMeasurements: true, sensor: true}}),
                () => true, 
                `Sensor with MAC address ${sensorMac} not found`);
            const measurements = await measurementRepo.getMeasurementsByID(measurementsObj.measurementsId);
            measurements.filter(measurement => {
                const createdAt = new Date(measurement.createdAt);
                return (!startDate || createdAt >= new Date(startDate)) &&
                    (!endDate || createdAt <= new Date(endDate));
            });
            return measurements;           
}

async getMeasurementsByNetwork(
    networkCode: string,
    startDate?: string,
    endDate?: string
): Promise<MeasurementsDAO[]> {
    throwBadRequestIfMissingFields(
        { networkCode },
        (item) => item !== null && item !== undefined,
        ["networkCode"]
    );
    throwBadRequestIfInvalidDate(
        startDate, endDate
    );
    const measurementsobj = await this.repo.find({
        where: { sensor: { gateway: { network: { code: networkCode } } } },
        relations: { sensor: { gateway: { network: true } }, singleMeasurements: true } },
    );
    return  measurementsobj;
}
}