import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateRentalInquiryDto } from './dto/create-rental_inquiry.dto';
import { UpdateRentalInquiryDto } from './dto/update-rental_inquiry.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Unit } from 'src/units/entities/unit.entity';
import { Property } from 'src/properties/entities/property.entity';
import { RentalInquiry } from './entities/rental_inquiry.entity';
import { NotificationsService } from 'src/notifications/notifications.service';
import { NotificationType } from 'src/notifications/entities/notification.entity';

@Injectable()
export class RentalInquiriesService {

  constructor(@InjectRepository(RentalInquiry) private readonly rentalInquiryRepository:Repository<RentalInquiry>,
    @InjectRepository(Unit) private readonly unitRepository:Repository<Unit>,
    @InjectRepository(Property) private readonly propertyRepository:Repository<Property>,
    private readonly notificationService: NotificationsService){}

  async create(createRentalInquiryDto: CreateRentalInquiryDto) {
    const existProperty = await this.propertyRepository.findOne({where:{id:createRentalInquiryDto.property_id},relations:['admin','landlord']})
        if(!existProperty){
          throw new NotFoundException(`Property with id ${createRentalInquiryDto.property_id} not found`)
        }

    const existUnit = await this.unitRepository.findOne({where:{id:createRentalInquiryDto.unit_id}})
        if(!existUnit){
          throw new NotFoundException(`Unit with id ${createRentalInquiryDto.unit_id} not found`)
        }

    const newRentalInquiry = this.rentalInquiryRepository.create({
      name: createRentalInquiryDto.name,
      email: createRentalInquiryDto.email,
      phone: createRentalInquiryDto.phone,
      message: createRentalInquiryDto.message,
      status: createRentalInquiryDto.status,
      unit: existUnit,
      property: existProperty,
    })

    const savedRentalInquiry = await this.rentalInquiryRepository.save(newRentalInquiry)

    if(existProperty.admin){
      await this.notificationService.create({
        user_id: existProperty.admin.id,
        message: `You have a new rental inquiry for property ${existProperty.name} unit ${existUnit.unit_number}`,
        type: NotificationType.GENERAL,
        is_read: false,
      })
      }

    if(existProperty.landlord){
      await this.notificationService.create({
        user_id: existProperty.landlord.id,
        message: `You have a new rental inquiry for property ${existProperty.name} unit ${existUnit.unit_number}`,
        type: NotificationType.GENERAL,
        is_read: false,
      })
      }
    return savedRentalInquiry;
  }

  async findAll(name?:string) {
    if(name){
      return await this.rentalInquiryRepository.find({
        where:{name},
        select:['id','name','email','phone','message','status','createdAt'],
        relations:['unit','property']
      })
    }else{
      return await this.rentalInquiryRepository.find({
        select:['id','name','email','phone','message','status','createdAt'],
        relations:['unit','property']
      })
    }
  }

  async findOne(id: string) {
    return await this.rentalInquiryRepository.findOne({where:{id},relations:['unit','property']});
  }

  async update(id: string, updateRentalInquiryDto: UpdateRentalInquiryDto) {
    return await this.rentalInquiryRepository.update(id, updateRentalInquiryDto);
  }

  async remove(id: string) {
    return await this.rentalInquiryRepository.delete(id);
  }
}
