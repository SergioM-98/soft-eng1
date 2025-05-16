import {Entity, PrimaryColumn, Column} from "typeorm";
// import {SensorDAO} from "./SensorDAO";

@Entity("gateways")
export class GatewayDAO {
  @PrimaryColumn({nullable: false})
  macAddress: string;

  @Column({nullable: false})
  name: string;

  @Column({nullable: false})
  description: string;

//   @Column({nullable: false})
//   sensors: Array<SensorDAO>;
}