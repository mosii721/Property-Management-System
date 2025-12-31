import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMessageDto } from './dto/create-message.dto';
import { UpdateMessageDto } from './dto/update-message.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Message } from './entities/message.entity';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { NotificationsService } from 'src/notifications/notifications.service';
import { NotificationType } from 'src/notifications/entities/notification.entity';

@Injectable()
export class MessagesService {

  constructor(@InjectRepository(Message) private readonly messageRepository:Repository<Message>,
  @InjectRepository(User) private readonly userRepository:Repository<User>,
  private readonly  notificationService: NotificationsService){

  }
  async create(createMessageDto: CreateMessageDto) {
    const existSender = await this.userRepository.findOneBy({id: createMessageDto.sender_id})
    if(!existSender){
      throw new NotFoundException(`Sender with id ${createMessageDto.sender_id} not found`)
    }

    const existReceiver = await this.userRepository.findOneBy({id: createMessageDto.receiver_id})
    if(!existReceiver){
      throw new NotFoundException(`Receiver with id ${createMessageDto.receiver_id} not found`)
    }

    const newMessage = this.messageRepository.create({
      content: createMessageDto.content,
      photo: createMessageDto.photo,
      is_read: createMessageDto.is_read ?? false,
      sender : existSender,
      receiver : existReceiver
    })

    const savedMessage = await this.messageRepository.save(newMessage)

    await this.notificationService.create({
      user_id: existReceiver.id,
      message: `You have a new message from ${existSender.name}`,
      type: NotificationType.OTHER,
      is_read: false,
    });

    return savedMessage;
  }

  async findAll() {
    return await this.messageRepository.find({relations:['sender','receiver']});
  }

  async findOne(id: string) {
    return await this.messageRepository.findOne({where:{id},relations:['sender','receiver']});
  }

  async update(id: string, updateMessageDto: UpdateMessageDto) {
    return await this.messageRepository.update(id, updateMessageDto);
  }

  async remove(id: string) {
    return await this.messageRepository.delete(id);
  }
}
