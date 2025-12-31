import { Unit } from "src/units/entities/unit.entity";
import { User } from "src/users/entities/user.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Relation } from "typeorm";

export enum MaintainanceRequestStatus {
    PENDING = 'pending',
    IN_PROGRESS = 'in_progress',
    COMPLETED = 'completed'
}

export enum MaintainanceRequestType {
    PLUMBING = 'plumbing',
    ELECTRICAL = 'electrical',
    PAINTING = 'painting',
    STRUCTURAL = 'structural',
    OTHER = 'other',
    GENERAL = 'general'
}

@Entity()
export class MaintainanceRequest {
    @PrimaryGeneratedColumn('uuid')
    id:string;

    @Column()
    description:string;

    @Column({ nullable: true })
    photo:string;

    @Column({ nullable: true })
    service_provider_name:string;

    @Column({ nullable: true })
    service_provider_number:string;

    @Column({type:'enum',enum:MaintainanceRequestStatus,default:MaintainanceRequestStatus.PENDING})
    status:MaintainanceRequestStatus;

    @Column({type:'enum',enum:MaintainanceRequestType,default:MaintainanceRequestType.OTHER})
    type:MaintainanceRequestType;

    @Column({ nullable: true })
    completed_at:string;

    @Column({type:'timestamp', default:() => 'CURRENT_TIMESTAMP'})
    createdAt: Date;

    @Column({type:'timestamp', default:() => 'CURRENT_TIMESTAMP',onUpdate:'CURRENT_TIMESTAMP'})
    updatedAt: Date;

    @ManyToOne(() => User, user => user.maintainanceRequests)
    @JoinColumn({ name: 'tenant_id' })
    tenant: Relation<User>;

    @ManyToOne(() => Unit, unit => unit.maintainanceRequests)
    @JoinColumn({ name: 'unit_id' })
    unit: Relation<Unit>;
}
