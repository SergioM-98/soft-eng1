import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { SensorDAO } from "./SensorDAO";

@Entity("measurements")
export class Measurement {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  createdAt: string;

  @Column("float")
  value: number;

  @Column()
  isOutlier: boolean;

  @ManyToOne(() => SensorDAO, (sensor) => sensor.measurements)
  sensor: SensorDAO;
}

