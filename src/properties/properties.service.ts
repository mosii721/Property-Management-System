import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { Property } from './entities/property.entity';
import { NotificationsService } from 'src/notifications/notifications.service';
import { NotificationType } from 'src/notifications/entities/notification.entity';

@Injectable()
export class PropertiesService {

  constructor(@InjectRepository(Property) private readonly propertyRepository:Repository<Property>,
    @InjectRepository(User) private readonly userRepository:Repository<User>,
  private readonly notificationService: NotificationsService){}

  async create(createPropertyDto: CreatePropertyDto) {
    const existLandlord = await this.userRepository.findOneBy({id: createPropertyDto.landlord_id})
        if(!existLandlord){
          throw new NotFoundException(`Landlord with id ${createPropertyDto.landlord_id} not found`)
        }

    let existAdmin: User | null = null
        if(createPropertyDto.admin_id){
          existAdmin = await this.userRepository.findOne({where:{id:createPropertyDto.admin_id}})
          if(!existAdmin){
            throw new NotFoundException(`Admin with id ${createPropertyDto.admin_id} not found`)
          }
        }

      const newProperty = this.propertyRepository.create({
        description: createPropertyDto.description,
        name: createPropertyDto.name,
        photo: createPropertyDto.photo,
        location: createPropertyDto.location,
        landlord: existLandlord,
        admin: existAdmin ?? undefined,
      })

      const savedProperty = await this.propertyRepository.save(newProperty)

      await this.notificationService.create({
          user_id: existLandlord.id,
          message: `Property ${savedProperty.name} has been added successfully `,
          type: NotificationType.GENERAL,
          is_read: false,
        })

      if(existAdmin){
        await this.notificationService.create({
          user_id: existAdmin.id,
          message: `You have a new assigned property ${savedProperty.name}`,
          type: NotificationType.GENERAL,
          is_read: false,
        })
        }

    return savedProperty;
  }

  async findAll(name?:string) {
    if(name){
      return await this.propertyRepository.find({
        where:{name},
        select:['id','name','photo','description','location','createdAt'],
        relations:['announcments','complaints','lease','payment','rentalInquiries','landlord','admin','unit']
      })
    }else{
      return await this.propertyRepository.find({
        select:['id','name','photo','description','location','createdAt'],
        relations:['announcments','complaints','lease','payment','rentalInquiries','landlord','admin','unit']
      })
    }
  }

  async findOne(id: string) {
    return await this.propertyRepository.findOne({where:{id},relations:['announcments','complaints','lease','payment','rentalInquiries','landlord','admin','unit']});
  }

  async update(id: string, updatePropertyDto: UpdatePropertyDto) {
    return await this.propertyRepository.update(id, updatePropertyDto);
  }

  async remove(id: string) {
    return await this.propertyRepository.delete(id);
  }
}
