import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateComplaintDto } from './dto/create-complaint.dto';
import { UpdateComplaintDto } from './dto/update-complaint.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Complaint } from './entities/complaint.entity';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { Unit } from 'src/units/entities/unit.entity';
import { Property } from 'src/properties/entities/property.entity';
import { NotificationsService } from 'src/notifications/notifications.service';
import { NotificationType } from 'src/notifications/entities/notification.entity';

@Injectable()
export class ComplaintsService {

  constructor(@InjectRepository(Complaint) private readonly complaintRepository:Repository<Complaint>,
  @InjectRepository(User) private readonly userRepository:Repository<User>,
  @InjectRepository(Unit) private readonly unitRepository:Repository<Unit>,
  @InjectRepository(Property) private readonly propertyRepository:Repository<Property>,
  private readonly notificationService: NotificationsService){}

  async create(createComplaintDto: CreateComplaintDto) {
    const existUser = await this.userRepository.findOneBy({id: createComplaintDto.tenant_id});
    if(!existUser){
      throw new NotFoundException(`Tenant with id ${createComplaintDto.tenant_id} not found`)
    }

    const existProperty = await this.propertyRepository.findOne({where:{id:createComplaintDto.property_id},relations:['admin','landlord']})
    if(!existProperty){
      throw new NotFoundException(`Property with id ${createComplaintDto.property_id} not found`)
    }

    let unit: Unit | null = null
    if(createComplaintDto.unit_id){
      unit = await this.unitRepository.findOne({where:{id:createComplaintDto.unit_id}, relations:['tenant']});
      if(!unit){
        throw new NotFoundException(`Unit with id ${createComplaintDto.unit_id} not found`)
      }

      if(unit && unit.tenant.id !== createComplaintDto.tenant_id){
        throw new BadRequestException('Unit does not belong to this user');
      }
    }

    const newComplaint = this.complaintRepository.create({
      description: createComplaintDto.description,
      photo:createComplaintDto.photo,
      resolved_at:createComplaintDto.resolved_at,
      rating:createComplaintDto.rating,
      status:createComplaintDto.status,
      type:createComplaintDto.type,
      tenant:existUser,
      unit:unit ?? undefined,
      property: existProperty,
    })

    const savedComplaint = await this.complaintRepository.save(newComplaint)

    await this.notificationService.create({
      user_id: existUser.id,
      message: `Your new complaint has been sent `,
      type: NotificationType.COMPLAINT,
      is_read: false,
    })

    if (existProperty.admin) {
        await this.notificationService.create({
          user_id: existProperty.admin.id,
          message: `New complaint created for property: ${existProperty.name} by ${existUser.name}`,
          type: NotificationType.COMPLAINT,
          is_read: false,
        });
      }

    if(existProperty.landlord){
      await this.notificationService.create({
      user_id: existProperty.landlord.id,
      message: `New complaint created for your property: ${existProperty.name} by ${existUser.name}`,
      type: NotificationType.COMPLAINT,
      is_read: false,
    });
    }
    return savedComplaint;
  }

  async findAll() {
    return await this.complaintRepository.find({relations:['tenant','unit','property']});
  }

  async findOne(id: string) {
    return await this.complaintRepository.findOne({where:{id},relations:['tenant','unit','property']});
  }

  async update(id: string, updateComplaintDto: UpdateComplaintDto) {
    return await this.complaintRepository.update(id,updateComplaintDto);
  }

  async remove(id: string) {
    return await this.complaintRepository.delete(id);
  }
}
