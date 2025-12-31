import { Lease } from "src/leases/entities/lease.entity";
import { Property } from "src/properties/entities/property.entity";
import { User } from "src/users/entities/user.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Relation } from "typeorm";

export enum PaymentStatus {
    PENDING = 'pending',
    COMPLETED = 'completed',
    FAILED = 'failed'
}

export enum PaymentMethod {
    CREDIT_CARD = 'credit_card',
    BANK_TRANSFER = 'bank_transfer',
    PAYPAL = 'paypal',
    CASH = 'cash',
    CHECK = 'check',
    OTHER = 'other',
    MPESA = 'mpesa'
}


@Entity()
export class Payment {
    @PrimaryGeneratedColumn('uuid')
    id:string;

    @Column()
    transactionId: string;

    @Column('float')
    amount:number;

    @Column({ type: 'enum', enum: PaymentStatus, default: PaymentStatus.PENDING })
    status:PaymentStatus;

    @Column({ type: 'enum', enum: PaymentMethod, default: PaymentMethod.CASH })
    method:PaymentMethod;

    @Column({type:'timestamp', default:() => 'CURRENT_TIMESTAMP'})
    createdAt: Date;

    @Column({type:'timestamp', default:() => 'CURRENT_TIMESTAMP',onUpdate:'CURRENT_TIMESTAMP'})
    updatedAt: Date;

    @ManyToOne(() => Lease, lease => lease.payment, {nullable: true})
    @JoinColumn({ name: 'lease_id' })
    lease : Relation<Lease>;

    @ManyToOne(() => User, user => user.tenantPayment, {nullable: true})
    @JoinColumn({ name: 'tenant_id' })
    tenant : Relation<User>;

    @ManyToOne(() => User, user => user.landlordPayment, {nullable: true})
    @JoinColumn({ name: 'landlord_id' })
    landlord : Relation<User>;

    @ManyToOne(() => Property, property => property.payment, {nullable: true})
    @JoinColumn({ name: 'property_id' })
    property : Relation<Property>;
}
