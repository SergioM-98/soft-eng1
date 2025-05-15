import { Gateway } from "@models/dto/Gateway";
import { table } from "console";
import { Entity, PrimaryColumn, Column, TableForeignKey, ManyToOne } from "typeorm";

@Entity("sensors")
export class SensorDAO {
  @PrimaryColumn({ nullable: false })
  macAddress: string;

  @Column({ nullable: false })
  name: string;

  @Column({ nullable: false })
  description: string;

  @Column({ nullable: false})
  variable: string;

  @Column({ nullable: false })
  unit: string;

  //@ManyToOne(type => GatewayDAO, gateway => gateway.sensors) gateway: GatewayDAO;

}
