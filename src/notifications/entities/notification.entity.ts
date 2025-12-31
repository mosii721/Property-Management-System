import { User } from "src/users/entities/user.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Relation } from "typeorm";

export enum NotificationType {
    PAYMENT = 'payment',
    MAINTENANCE = 'maintenance',
    ANNOUNCEMENT = 'announcement',
    GENERAL = 'general',
    COMPLAINT = 'complaint',
    GARBAGE = 'garbage',
    OTHER = 'other'
}

@Entity()
export class Notification {
    @PrimaryGeneratedColumn('uuid')
    id:string;

    @Column()
    message:string;

    @Column({ default: false })
    is_read:boolean;

    @Column({ type: 'enum', enum: NotificationType, default: NotificationType.GENERAL })
    type:NotificationType;

    @Column({type:'timestamp', default:() => 'CURRENT_TIMESTAMP'})
    createdAt: Date;

    @Column({type:'timestamp', default:() => 'CURRENT_TIMESTAMP',onUpdate:'CURRENT_TIMESTAMP'})
    updatedAt: Date;

    @ManyToOne(() => User, user => user.notifications)
    @JoinColumn({ name: 'user_id' })
    user: Relation<User>
}
