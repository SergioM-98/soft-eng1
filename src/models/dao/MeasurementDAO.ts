import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn} from "typeorm";
import { MeasurementsDAO } from "./MeasurementsDAO";


@Entity("single_measurements")
export class MeasurementDAO {
  @PrimaryGeneratedColumn()
  measurementId: number;

  @Column()
  createdAt: string;

  @Column("float")
  value: number;

  @ManyToOne(() => MeasurementsDAO, (measurments) => measurments.measurement, {
    onDelete: "CASCADE",
    onUpdate: "CASCADE"
  })
  @JoinColumn({ name: "measurementsId" }) // Specify the foreign key column name
  measurements: MeasurementsDAO;
}

