import { Entity, PrimaryColumn, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Measurement {

  @PrimaryGeneratedColumn()
  id: number; // Primary key

  @Column()
  createdAt: string;

  @Column("float")
  value: number;

  @Column()
  isOutlier: boolean;
}

