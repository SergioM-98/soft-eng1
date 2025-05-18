import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn} from "typeorm";
import { GatewayDAO } from "./GatewayDAO";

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

  //TO DO Measurements
  @ManyToOne(() => GatewayDAO, (gateway) => gateway.sensors)
  @JoinColumn()
  gateway: GatewayDAO;

}


