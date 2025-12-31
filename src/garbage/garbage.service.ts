import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateGarbageDto } from './dto/create-garbage.dto';
import { UpdateGarbageDto } from './dto/update-garbage.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Garbage } from './entities/garbage.entity';
import { Repository } from 'typeorm';
import { Property } from 'src/properties/entities/property.entity';
import { NotificationsService } from 'src/notifications/notifications.service';
import { NotificationType } from 'src/notifications/entities/notification.entity';

@Injectable()
export class GarbageService {

  constructor(@InjectRepository(Garbage) private readonly garbageRepository:Repository<Garbage>,
      @InjectRepository(Property) private readonly propertyRepository:Repository<Property>,
      private readonly notificationService: NotificationsService){}

  async create(createGarbageDto: CreateGarbageDto) {
    const existProperty = await this.propertyRepository.findOne({where:{id:createGarbageDto.property_id},relations:['admin','landlord','unit','unit.tenant']})
      if(!existProperty){
        throw new NotFoundException(`Property with id ${createGarbageDto.property_id} not found`)
      }

    const newGarbage = this.garbageRepository.create({
      day:createGarbageDto.day,
      time:createGarbageDto.time,
      property:existProperty
    })

    const savedGarbage = await this.garbageRepository.save(newGarbage)

    const tenants = existProperty.unit // array of  all units
      .map((unit) => unit.tenant)//returns an array of  all tenants
      .filter((tenant) => tenant);

    if(existProperty.landlord){
      await this.notificationService.create({
        user_id: existProperty.landlord.id,
        message: `New garbage schedule for property ${existProperty.name} unit`,
        type: NotificationType.GARBAGE,
        is_read: false,
      })
      }

    for (const tenant of  tenants){
    await this.notificationService.create({
      user_id:tenant.id,
      message:`Garbage collection for ${existProperty.name} is scheduled on ${createGarbageDto.day} at ${createGarbageDto.time}`,
      type: NotificationType.GARBAGE,
      is_read: false,
    })
    }
    return savedGarbage;
  }

  async findAll() {
    return await this.garbageRepository.find({relations:['property']});
  }

  async findOne(id: string) {
    return await this.garbageRepository.findOne({where:{id},relations:['property']});
  }

  async update(id: string, updateGarbageDto: UpdateGarbageDto) {
    return await this.garbageRepository.update(id, updateGarbageDto);
  }

  async remove(id: string) {
    return await this.garbageRepository.delete(id);
  }
}
