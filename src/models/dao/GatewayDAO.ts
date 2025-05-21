import {Entity, PrimaryColumn, Column, OneToMany, ManyToOne, JoinColumn} from "typeorm";
import {SensorDAO} from "./SensorDAO";
import {NetworkDAO} from "./NetworkDAO";
import { join } from "path";

@Entity("gateways")
export class GatewayDAO {
  @PrimaryColumn({nullable: false})
  macAddress: string;

  @Column({nullable: false})
  name: string;

  @Column({nullable: false})
  description: string;

  @OneToMany(() => SensorDAO, (sensor) => sensor.gateway)
  sensors: Array<SensorDAO>;

  @ManyToOne(() => NetworkDAO, (network) => network.gateways, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE" 
  })
  @JoinColumn({ name: "networkCode" }) // Foreign key column name
  network: NetworkDAO;
}