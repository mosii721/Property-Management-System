import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { UpdateNotificationDto } from './dto/update-notification.dto';
import { User } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Notification } from './entities/notification.entity';

@Injectable()
export class NotificationsService {
  
  constructor(@InjectRepository(Notification) private readonly notificationRepository:Repository<Notification>,
    @InjectRepository(User) private readonly userRepository:Repository<User>){}

  async create(createNotificationDto: CreateNotificationDto) {
    const existUser = await this.userRepository.findOneBy({id: createNotificationDto.user_id});
        if(!existUser){
          throw new NotFoundException(`User with id ${createNotificationDto.user_id} not found`)
        }

        const newNotification = this.notificationRepository.create({
          message: createNotificationDto.message,
          is_read: createNotificationDto.is_read ?? false,
          type: createNotificationDto.type,
          user: existUser
        })

        const savedNotification = await this.notificationRepository.save(newNotification)
    return savedNotification;
  }

  async findAll() {
    return await this.notificationRepository.find({relations:['user']});
  }

  async findOne(id: string) {
    return await this.notificationRepository.findOne({where:{id},relations:['user']});
  }

  async update(id: string, updateNotificationDto: UpdateNotificationDto) {
    return await this.notificationRepository.update(id, updateNotificationDto);
  }

  async remove(id: string) {
    return await this.notificationRepository.delete(id);
  }
}
