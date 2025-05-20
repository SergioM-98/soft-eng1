import { Entity, PrimaryColumn, Column, ManyToOne, OneToMany, JoinColumn } from "typeorm";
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


  @ManyToOne(() => GatewayDAO, (gateway) => gateway.sensors, {
    onDelete: "CASCADE", 
    onUpdate: "CASCADE" 
  })
  @JoinColumn({ name: "gatewayMacAddress" }) 
  gateway: GatewayDAO;

  @OneToMany(() => Measurement, (measurement) => measurement.sensor)
  measurements: Measurement[];
}


