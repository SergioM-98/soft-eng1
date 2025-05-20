import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany} from "typeorm";
import { SensorDAO } from "./SensorDAO";
import { MeasurementDAO } from "./MeasurementDAO";

@Entity()
export class MeasurementsDAO {
  @PrimaryGeneratedColumn()
  id: number; 

  @Column({ nullable: true })
  startDate: string;

  @Column({ nullable: true })
  endDate: string;

  @Column("float", { nullable: false })
  mean: number;

  @Column("float", { nullable: false })
  variance: number;

  @Column("float", { nullable: false })
  upperThreshold: number;

  @Column("float", { nullable: false })
  lowerThreshold: number;

  @ManyToOne(() => SensorDAO, (sensor) => sensor.measurements, {
      onDelete: "CASCADE",
      onUpdate: "CASCADE"
    })

    @JoinColumn({ name: "sensorMacAddress" }) // Specify the foreign key column name
    sensor: SensorDAO;
  
    @OneToMany(() => MeasurementDAO, (measurement) => measurement.measurements)
    measurement: MeasurementDAO[];

  }