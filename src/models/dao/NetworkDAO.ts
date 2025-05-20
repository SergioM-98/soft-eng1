import { Entity, PrimaryColumn, Column, OneToMany, JoinColumn } from "typeorm";
import { GatewayDAO } from "./GatewayDAO";

@Entity("networks")
export class NetworkDAO {
  @PrimaryColumn({ nullable: false })
  code: string;

  @Column({ nullable: false })
  name: string;

  @Column({ nullable: false })
  description: string;

  // TODO: Add Gateways
  @OneToMany(() => GatewayDAO, (gateway) => gateway.network)
  
  gateways: Array<GatewayDAO>;
}