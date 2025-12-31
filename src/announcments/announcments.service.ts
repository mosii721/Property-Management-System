import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAnnouncmentDto } from './dto/create-announcment.dto';
import { UpdateAnnouncmentDto } from './dto/update-announcment.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Announcment } from './entities/announcment.entity';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { Property } from 'src/properties/entities/property.entity';
import { NotificationsService } from 'src/notifications/notifications.service';
import { NotificationType } from 'src/notifications/entities/notification.entity';

@Injectable()
export class AnnouncmentsService {

  constructor(@InjectRepository(Announcment) private readonly announcmentRepository:Repository<Announcment>,
  @InjectRepository(User) private readonly userRepository:Repository<User>,
  @InjectRepository(Property) private readonly propertyRepository:Repository<Property>,
  private readonly notificationService: NotificationsService){}

  async create(createAnnouncmentDto: CreateAnnouncmentDto) {
    const existUser = await this.userRepository.findOneBy({id:createAnnouncmentDto.created_by});

    if(!existUser){
      throw new NotFoundException(`User with id ${createAnnouncmentDto.created_by} nott found`)
    }

    const existProperty = await this.propertyRepository.findOne({where:{id:createAnnouncmentDto.property_id},relations:['unit','unit.tenant']})

    if(!existProperty){
      throw new NotFoundException(`Property with id ${createAnnouncmentDto.property_id} not found`)
    }

    const newAnnouncment = this.announcmentRepository.create({
      title: createAnnouncmentDto.title,
      content: createAnnouncmentDto.content,
      creator: existUser,
      property: existProperty,
    })

    const savedAnnouncment = await this.announcmentRepository.save(newAnnouncment)

    const tenants = existProperty.unit // array of  all units
      .map((unit) => unit.tenant)//returns an array of  all tenants
      .filter((tenant) => tenant);//removes any falsy values from the array (like null, undefined, etc.).

      for (const tenant of  tenants){
    await this.notificationService.create({
      user_id:tenant.id,
      message:`There is a new Announcment from ${existUser.name}`,
      type: NotificationType.ANNOUNCEMENT,
      is_read: false,
    })
    }

    await this.notificationService.create({
      user_id: existUser.id,
      message: `Your new announcement has been sent `,
      type: NotificationType.ANNOUNCEMENT,
      is_read: false,
    })

    if(existProperty.landlord){
      await this.notificationService.create({
      user_id: existProperty.landlord.id,
      message: `New announcement created for your property: ${existProperty.name}`,
      type: NotificationType.ANNOUNCEMENT,
      is_read: false,
    });
    }

    if (existProperty.admin) {
    await this.notificationService.create({
      user_id: existProperty.admin.id,
      message: `New announcement created for property: ${existProperty.name}`,
      type: NotificationType.ANNOUNCEMENT,
      is_read: false,
    });
  }

    return savedAnnouncment;
  }

  async findAll(title?:string) {
    if(title){
      return await this.announcmentRepository.find({
        where:{title},
        select:['id','title','content','createdAt'],
        relations:['creator','property']
      })
    }else{
      return await this.announcmentRepository.find({
        select:['id','title','content','createdAt'],
        relations:['creator','property']
      })
    }
  }

  async findOne(id: string) {
    return await this.announcmentRepository.findOne({where:{id},relations:['creator','property']});
  }

  async update(id: string, updateAnnouncmentDto: UpdateAnnouncmentDto) {
    return await this.announcmentRepository.update(id,updateAnnouncmentDto);
  }

  async remove(id: string) {
    return await this.announcmentRepository.delete(id);
  }
}
