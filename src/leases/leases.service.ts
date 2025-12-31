import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateLeaseDto } from './dto/create-lease.dto';
import { UpdateLeaseDto } from './dto/update-lease.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Lease } from './entities/lease.entity';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { Unit } from 'src/units/entities/unit.entity';
import { Property } from 'src/properties/entities/property.entity';
import { NotificationsService } from 'src/notifications/notifications.service';
import { NotificationType } from 'src/notifications/entities/notification.entity';

@Injectable()
export class LeasesService {

  constructor(@InjectRepository(Lease) private readonly leaseRepository:Repository<Lease>,
  @InjectRepository(User) private readonly userRepository:Repository<User>,
  @InjectRepository(Unit) private readonly unitRepository:Repository<Unit>,
  @InjectRepository(Property) private readonly propertyRepository:Repository<Property>,
  private readonly  notificationService: NotificationsService){}

  async create(createLeaseDto: CreateLeaseDto) {
    const existUser = await this.userRepository.findOneBy({id: createLeaseDto.tenant_id})
    if(!existUser){
      throw new NotFoundException(`Tenant with id ${createLeaseDto.tenant_id} not found`)
    }

    const existUnit = await this.unitRepository.findOne({where:{id:createLeaseDto.unit_id},relations:['property', 'property.landlord', 'property.admin']})
    if(!existUnit){
      throw new NotFoundException(`Unit with id ${createLeaseDto.unit_id} not found`)
    }

    let property: Property | null = null
    if(createLeaseDto.property_id){
      property = await this.propertyRepository.findOne({where:{id:createLeaseDto.property_id},relations:['unit']})
      if(!property){
        throw new NotFoundException(`Property with id ${createLeaseDto.property_id} not found`)
      }
    }

    const newLease = this.leaseRepository.create({
      start_date: createLeaseDto.start_date,
      end_date: createLeaseDto.end_date,
      status: createLeaseDto.status,
      rent_amount: createLeaseDto.rent_amount,
      tenant: existUser,
      unit: existUnit,
      property: property ?? undefined,
    })

    const savedLease = await this.leaseRepository.save(newLease)

    if (existUnit.property?.admin) {
      await this.notificationService.create({
        user_id: existUnit.property.admin.id,
        message: `New lease created for property: ${existUnit.property.name}, unit ${existUnit.unit_number} by ${existUser.name}`,
        type: NotificationType.GENERAL,
        is_read: false,
        });
      }

    if(existUnit.property?.landlord){
      await this.notificationService.create({
      user_id: existUnit.property.landlord.id,
      message: `New lease created for your property: ${existUnit.property.name}, unit ${existUnit.unit_number} by ${existUser.name}`,
      type: NotificationType.GENERAL,
      is_read: false,
    });
    }
    return savedLease;
  }

  async findAll() {
    return await this.leaseRepository.find({relations:['tenant','unit','property','payment']});
  }

  async findOne(id: string) {
    return await this.leaseRepository.findOne({where:{id},relations:['tenant','unit','property','payment']});
  }

  async update(id: string, updateLeaseDto: UpdateLeaseDto) {
    return await this.leaseRepository.update(id,updateLeaseDto);
  }

  async remove(id: string) {
    return await this.leaseRepository.delete(id);
  }
}
