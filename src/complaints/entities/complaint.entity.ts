import { Property } from "src/properties/entities/property.entity";
import { Unit } from "src/units/entities/unit.entity";
import { User } from "src/users/entities/user.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Relation } from "typeorm";

export enum ComplaintStatus{
    PENDING = 'pending',
    RESOLVED = 'resolved'
}

export enum ComplaintType{
    MAINTENANCE = 'maintenance',
    NOISE = 'noise',
    GARBAGE = 'garbage',
    SECURITY = 'security',
    RENT = 'rent',
    PARKING = 'parking',
    OTHER = 'other'
}

@Entity()
export class Complaint {
    @PrimaryGeneratedColumn('uuid')
    id:string;

    @Column()
    description:string;

    @Column('float' ,{ nullable: true })
    rating: number;

    @Column({ nullable: true })
    photo:string;

    @Column({ nullable: true })
    resolved_at:string;

    @Column({ type: 'enum', enum: ComplaintStatus,default:ComplaintStatus.PENDING })
    status:ComplaintStatus;

    @Column({ type: 'enum', enum: ComplaintType,default:ComplaintType.OTHER })
    type:ComplaintType ;

    @Column({type:'timestamp', default:() => 'CURRENT_TIMESTAMP'})
    createdAt:Date;

    @Column({type:'timestamp', default:() => 'CURRENT_TIMESTAMP',onUpdate:'CURRENT_TIMESTAMP'})
    UpdatedAt:Date;

    @ManyToOne(() => User, user => user.tenantComplaints)
    @JoinColumn({ name: 'tenant_id' })
    tenant: Relation<User>;

    @ManyToOne(() => Unit, unit => unit.complaints, {nullable: true})
    @JoinColumn({ name: 'unit_id' })
    unit: Relation<Unit>;

    @ManyToOne(() => Property, property => property.complaints)
    @JoinColumn({ name: 'property_id' })
    property: Relation<Property>;
}
