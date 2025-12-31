
import { Announcment } from "src/announcments/entities/announcment.entity";
import { Complaint } from "src/complaints/entities/complaint.entity";
import { Lease } from "src/leases/entities/lease.entity";
import { MaintainanceRequest } from "src/maintainance_requests/entities/maintainance_request.entity";
import { Message } from "src/messages/entities/message.entity";
import { Notification } from "src/notifications/entities/notification.entity";
import { Payment } from "src/payments/entities/payment.entity";
import { Property } from "src/properties/entities/property.entity";
import { Unit } from "src/units/entities/unit.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

export enum Role{
    ADMIN = 'admin',
    LANDLORD = 'landlord',
    TENANT = 'tenant'
}

@Entity()
export class User {
    @PrimaryGeneratedColumn('uuid')
    id:string;

    @Column()
    name:string;

    @Column({ unique: true })
    email:string;

    @Column()
    password:string;

    @Column({type:'text', nullable:true,default:null})
    hashedRefreshToken:string | null;

    @Column()
    phone:string;

    @Column({ default: true })
    active:boolean;

    @Column({ nullable: true })
    profile_photo:string;

    @Column({type:'enum',enum:Role,default:Role.TENANT})
    role: Role;

    @Column({type:'varchar', nullable:true,default:null })
    otpCode:string | null;

    @Column({ type:'timestamptz', nullable:true,default:null})
    otpExpiry: Date | null;

    @Column({type:'timestamp', default:() => 'CURRENT_TIMESTAMP'})
    createdAt: Date;

    @Column({type:'timestamp', default:() => 'CURRENT_TIMESTAMP',onUpdate:'CURRENT_TIMESTAMP'})
    updatedAt: Date;

    @OneToMany(() => Announcment, announcment => announcment.creator)
    announcments: Announcment[];

    @OneToMany(() => Complaint, complaint => complaint.tenant)
    tenantComplaints: Complaint[];

    @OneToMany(() => Lease, lease => lease.tenant)
    tenantLease: Lease[];

    @OneToMany(() => MaintainanceRequest, maintainanceRequest => maintainanceRequest.tenant)
    maintainanceRequests: MaintainanceRequest[];

    @OneToMany(() => Message, message => message.sender)
    sentMessages: Message[];

    @OneToMany(() => Message, message => message.receiver)
    receivedMessages: Message[];

    @OneToMany(() => Notification, notification => notification.user)
    notifications: Notification[];

    @OneToMany(() => Payment, payment => payment.tenant)
    tenantPayment: Payment[];

    @OneToMany(() => Payment, payment => payment.landlord)
    landlordPayment: Payment[];

    @OneToMany(() => Property, property => property.landlord)
    landlordProperties: Property[];

    @OneToMany(() => Property, property => property.admin)
    adminProperties: Property[];

    @OneToMany(() => Unit, unit => unit.tenant)
    units: Unit[];

}
