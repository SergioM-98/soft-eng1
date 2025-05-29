import { Entity, PrimaryColumn, Column, OneToMany, JoinColumn } from "typeorm";
import { GatewayDAO } from "./GatewayDAO";

@Entity("networks")
export class NetworkDAO {
  @PrimaryColumn({ nullable: false })
  code: string;

  @Column({ nullable: true })
  name: string;

  @Column({ nullable: true })
  description: string;

  // TODO: Add Gateways
  @OneToMany(() => GatewayDAO, (gateway) => gateway.network)
  
  gateways: Array<GatewayDAO>;
}