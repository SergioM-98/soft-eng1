import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Measurements {
  /* @PrimaryGeneratedColumn()
  id: number; */

  @Column()
  sensorMacAddress: string;

  @Column()
  startDate: string;

  @Column()
  endDate: string;

  @Column("float")
  mean: number;

  @Column("float")
  variance: number;

  @Column("float")
  upperThreshold: number;

  @Column("float")
  lowerThreshold: number;
}
