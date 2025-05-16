import { Entity, PrimaryColumn, Column } from "typeorm";

@Entity()
export class Measurement {

@PrimaryColumn({ nullable: false })
  sensorMacAddress: string; // Foreign key part of composite PK

  @ManyToOne(() => SensorDAO, sensor => sensor.measurement, { eager: true })
  @JoinColumn({ name: "macAddress" })
  sensor: SensorDAO;

  @Column()
  gatewayMac: string;

  @Column()
  networkCode: string; 

  @PrimaryColumn()
  createdAt: string;

  @Column("float")
  value: number;

  @Column()
  isOutlier: boolean;
}

/* ` @PrimaryColumn({ type: 'int', name: 'songId' })
@manytoone(() => Song, (song) => song.id, {
nullable: false,
onUpdate: 'CASCADE',
onDelete: 'CASCADE',
}) */

