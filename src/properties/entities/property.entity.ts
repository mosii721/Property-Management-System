import { Announcment } from "src/announcments/entities/announcment.entity";
import { Complaint } from "src/complaints/entities/complaint.entity";
import { Garbage } from "src/garbage/entities/garbage.entity";
import { Lease } from "src/leases/entities/lease.entity";
import { Payment } from "src/payments/entities/payment.entity";
import { RentalInquiry } from "src/rental_inquiries/entities/rental_inquiry.entity";
import { Unit } from "src/units/entities/unit.entity";
import { User } from "src/users/entities/user.entity";
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, Relation } from "typeorm";

@Entity()
export class Property {
    @PrimaryGeneratedColumn('uuid')
    id:string;

    @Column({ nullable: true })
    description:string;

    @Column()
    name:string;

    @Column('json')
    location:  { latitude: number; longitude: number; address: string };

    @Column({ nullable: true })
    photo:string;

    @Column({type:'timestamp', default:() => 'CURRENT_TIMESTAMP'})
    createdAt: Date;

    @Column({type:'timestamp', default:() => 'CURRENT_TIMESTAMP',onUpdate:'CURRENT_TIMESTAMP'})
    updatedAt: Date;

    @OneToMany(() => Announcment, announcment => announcment.property)
    announcments: Announcment[];

    @OneToMany(() => Complaint, complaint => complaint.property)
    complaints: Complaint[];

    @OneToMany(() => Lease, lease => lease.property)
    lease: Lease[];

    @OneToMany(() => Payment, payment => payment.property)
    payment: Payment[];

    @OneToMany(() => RentalInquiry, rentalInquiry => rentalInquiry.property)
    rentalInquiries: RentalInquiry[];

    @ManyToOne(() => User, user => user.landlordProperties)
    @JoinColumn({ name: 'landlord_id' })
    landlord: Relation<User>;

    @ManyToOne(() => User, user => user.adminProperties, {nullable: true})
    @JoinColumn({ name: 'admin_id' })
    admin: Relation<User>;

    @OneToMany(() => Unit, unit => unit.property)
    unit: Unit[];

    @OneToMany(() => Garbage, garbage => garbage.property)
    garbageSchedules: Garbage[];
}
