import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany} from "typeorm";
import { SensorDAO } from "./SensorDAO";
import { MeasurementDAO } from "./MeasurementDAO";

@Entity("measurements")
export class MeasurementsDAO {
  @PrimaryGeneratedColumn()
  measurementsId: number; 

  @ManyToOne(() => SensorDAO, (sensor) => sensor.measurements, {
      onDelete: "CASCADE",
      onUpdate: "CASCADE"
    })

    @JoinColumn({ name: "sensorMacAddress" }) // Specify the foreign key column name
    sensor: SensorDAO;
  
    @OneToMany(() => MeasurementDAO, (measurement) => measurement.measurements)
    singleMeasurements: MeasurementDAO[];

  }