import { Complaint } from "src/complaints/entities/complaint.entity";
import { Lease } from "src/leases/entities/lease.entity";
import { MaintainanceRequest } from "src/maintainance_requests/entities/maintainance_request.entity";
import { Property } from "src/properties/entities/property.entity";
import { RentalInquiry } from "src/rental_inquiries/entities/rental_inquiry.entity";
import { User } from "src/users/entities/user.entity";
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, Relation } from "typeorm";

export enum UnitStatus {
    VACANT = 'vacant',
    OCCUPIED = 'occupied',
    MAINTENANCE = 'maintenance'
}

@Entity()
export class Unit {
    @PrimaryGeneratedColumn('uuid')
    id:string;

    @Column()
    unit_number:string;

    @Column()
    description:string;

    @Column()
    rent:number;

    @Column()
    bedrooms:number;

    @Column({ nullable: true })
    photo:string;

    @Column()
    bathrooms:number;

    @Column('float')
    square_feet:number;

    @Column({type:'enum',enum:UnitStatus,default:UnitStatus.VACANT})
    status:UnitStatus ;

    @Column({type:'timestamp', default:() => 'CURRENT_TIMESTAMP'})
    createdAt: Date;

    @Column({type:'timestamp', default:() => 'CURRENT_TIMESTAMP',onUpdate:'CURRENT_TIMESTAMP'})
    updatedAt: Date;

    @OneToMany(() => Complaint, complaint => complaint.unit)
    complaints: Complaint[];

    @OneToMany(() => Lease, lease => lease.unit)
    lease: Lease[];

    @OneToMany(() => MaintainanceRequest, maintainanceRequest => maintainanceRequest.unit)
    maintainanceRequests: MaintainanceRequest[];

    @OneToMany(() => RentalInquiry, rentalInquiry => rentalInquiry.unit)
    rentalInquiries: RentalInquiry[];

    @ManyToOne(() => Property, property => property.unit)
    @JoinColumn({ name: 'property_id' })
    property: Relation<Property>;

    @ManyToOne(() => User, user => user.units , { nullable:true })
    @JoinColumn({ name: 'tenant_id' })
    tenant: Relation<User>;

}
