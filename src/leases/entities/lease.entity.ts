import { Payment } from "src/payments/entities/payment.entity";
import { Property } from "src/properties/entities/property.entity";
import { Unit } from "src/units/entities/unit.entity";
import { User } from "src/users/entities/user.entity";
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, Relation } from "typeorm";

export enum LeaseStatus {
    ACTIVE = 'active',
    PENDING = 'pending',
    TERMINATED = 'terminated'
}

@Entity()
export class Lease {
    @PrimaryGeneratedColumn('uuid')
    id:string;

    @Column({ type: 'timestamp'})
    start_date:string;

    @Column({ type: 'timestamp',nullable: true })
    end_date:string;

    @Column({type:'enum',enum:LeaseStatus,default:LeaseStatus.ACTIVE})
    status:LeaseStatus;

    @Column()
    rent_amount:number;

    @Column({type:'timestamp', default:() => 'CURRENT_TIMESTAMP'})
    createdAt: Date;

    @Column({type:'timestamp', default:() => 'CURRENT_TIMESTAMP',onUpdate:'CURRENT_TIMESTAMP'})
    updatedAt: Date;

    @ManyToOne(() => User, user => user.tenantLease)
    @JoinColumn({ name: 'tenant_id' })
    tenant: Relation<User>;

    @ManyToOne(() => Unit, unit => unit.lease)
    @JoinColumn({ name: 'unit_id' })
    unit: Relation<Unit>;

    @ManyToOne(() => Property, property => property.lease, {nullable: true})
    @JoinColumn({ name: 'property_id' })
    property : Relation<Property>;

    @OneToMany(() => Payment, payment => payment.lease)
    payment: Payment[];
}
