import { Property } from "src/properties/entities/property.entity";
import { Unit } from "src/units/entities/unit.entity";

import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Relation } from "typeorm";

export enum InquiryStatus {
    NEW = 'new',
    VIEWED = 'viewed',
    REPLIED = 'replied',
    CLOSED = 'closed'
}

@Entity()
export class RentalInquiry {
    @PrimaryGeneratedColumn('uuid')
    id:string;

    @Column()
    name:string;

    @Column()
    email:string;

    @Column()
    phone:string;

    @Column({ nullable: true })
    message:string;

    @Column({type:'enum',enum:InquiryStatus,default:InquiryStatus.NEW})
    status:InquiryStatus;

    @Column({type:'timestamp', default:() => 'CURRENT_TIMESTAMP'})
    createdAt: Date;

    @Column({type:'timestamp', default:() => 'CURRENT_TIMESTAMP',onUpdate:'CURRENT_TIMESTAMP'})
    updatedAt: Date;

    @ManyToOne(() => Unit, unit => unit.rentalInquiries)
    @JoinColumn({ name: 'unit_id' })
    unit: Relation<Unit>;

    @ManyToOne(() => Property, property => property.rentalInquiries)
    @JoinColumn({ name: 'property_id' })
    property: Relation<Property>;
}
