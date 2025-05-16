import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Measurements {
  /* @PrimaryGeneratedColumn()
  id: number; */

  @Column()
  startDate: string;
  //TODOOOOOOOOOOOOOOOOOOOO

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
