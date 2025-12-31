import { Property } from 'src/properties/entities/property.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';


@Entity()
export class Garbage {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    day: string; 

    @Column()
    time: string;
    
    @Column({type:'timestamp', default:() => 'CURRENT_TIMESTAMP'})
    createdAt: Date;

    @Column({type:'timestamp', default:() => 'CURRENT_TIMESTAMP',onUpdate:'CURRENT_TIMESTAMP'})
    updatedAt: Date;

    
    @ManyToOne(() => Property, property => property.garbageSchedules)
    @JoinColumn({ name: 'property_id' })
    property: Property;
}
