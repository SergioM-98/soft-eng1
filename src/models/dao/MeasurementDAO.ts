import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn} from "typeorm";
import { MeasurementsDAO } from "./MeasurementsDAO";


@Entity("measurements")
export class MeasurementDAO {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  createdAt: string;

  @Column("float")
  value: number;

  @Column()
  isOutlier: boolean;

  @ManyToOne(() => MeasurementsDAO, (measurments) => measurments.measurement, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE"
  })
  @JoinColumn({ name: "sensorMacAddress" }) // Specify the foreign key column name
  measurements: MeasurementsDAO;
}

