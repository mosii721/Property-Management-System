import { User } from "src/users/entities/user.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Relation } from "typeorm";

@Entity()
export class Message {
    @PrimaryGeneratedColumn('uuid')
    id:string;

    @Column()
    content:string;

    @Column({ nullable: true })
    photo:string;

    @Column({ default: false })
    is_read:boolean;

    @Column({type:'timestamp', default:() => 'CURRENT_TIMESTAMP'})
    createdAt: Date;

    @Column({type:'timestamp', default:() => 'CURRENT_TIMESTAMP',onUpdate:'CURRENT_TIMESTAMP'})
    updatedAt: Date;

    @ManyToOne(() => User, user => user.sentMessages)
    @JoinColumn({ name: 'sender_id' })
    sender: Relation<User>;

    @ManyToOne(() => User, user => user.receivedMessages)
    @JoinColumn({ name: 'receiver_id' })
    receiver: Relation<User>;
}
