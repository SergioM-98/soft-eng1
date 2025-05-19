import { Entity, PrimaryColumn, Column, ManyToOne, OneToMany } from "typeorm";
import { GatewayDAO } from "./GatewayDAO";
import { Measurement } from "./Measurement";

@Entity("sensors")
export class SensorDAO {
  @PrimaryColumn({ nullable: false })
  macAddress: string;

  @Column({ nullable: false })
  name: string;

  @Column({ nullable: false })
  description: string;

  @Column({ nullable: false })
  variable: string;

  @Column({ nullable: false })
  unit: string;

  //TO DO Measurements
  //TO DO Gateways
  @ManyToOne(() => GatewayDAO, (gateway) => gateway.sensors)
  gateway: GatewayDAO;

  @OneToMany(() => Measurement, (measurement) => measurement.sensor)
  measurements: Measurement[];
}


