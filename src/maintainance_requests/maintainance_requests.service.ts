import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMaintainanceRequestDto } from './dto/create-maintainance_request.dto';
import { UpdateMaintainanceRequestDto } from './dto/update-maintainance_request.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { MaintainanceRequest } from './entities/maintainance_request.entity';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { Unit } from 'src/units/entities/unit.entity';
import { NotificationsService } from 'src/notifications/notifications.service';
import { NotificationType } from 'src/notifications/entities/notification.entity';

@Injectable()
export class MaintainanceRequestsService {
  constructor(@InjectRepository(MaintainanceRequest) private readonly maintainanceRequestRepository:Repository<MaintainanceRequest>,
  @InjectRepository(User) private readonly userRepository:Repository<User>,
  @InjectRepository(Unit) private readonly unitRepository:Repository<Unit>,
  private readonly notificationService: NotificationsService){}

  async create(createMaintainanceRequestDto: CreateMaintainanceRequestDto) {
    const existUser = await this.userRepository.findOneBy({id: createMaintainanceRequestDto.tenant_id})
    if(!existUser){
      throw new NotFoundException(`Tenant with id ${createMaintainanceRequestDto.tenant_id} not found`)
    }

    const existUnit = await this.unitRepository.findOne({where:{id:createMaintainanceRequestDto.unit_id},relations:['property', 'property.landlord', 'property.admin']})
    if(!existUnit){
      throw new NotFoundException(`Unit with id ${createMaintainanceRequestDto.unit_id} not found`)
    }

    const newMaintainanceRequest = this.maintainanceRequestRepository.create({
      description: createMaintainanceRequestDto.description,
      photo : createMaintainanceRequestDto.photo,
      service_provider_name: createMaintainanceRequestDto.service_provider_name,
      service_provider_number: createMaintainanceRequestDto.service_provider_number,
      status: createMaintainanceRequestDto.status,
      type: createMaintainanceRequestDto.type,
      completed_at: createMaintainanceRequestDto.completed_at,
      tenant: existUser,
      unit: existUnit,
    })

    const savedMaintainanceRequest = await this.maintainanceRequestRepository.save(newMaintainanceRequest)

    await this.notificationService.create({
      user_id: existUser.id,
      message: `Your new Maintainance Request has been sent `,
      type: NotificationType.MAINTENANCE,
      is_read: false,
    })

    if(existUnit.property?.landlord){
    await this.notificationService.create({
      user_id: existUnit.property.landlord.id,
      message: `There is a new Maintainance Request from ${existUser.name}`,
      type: NotificationType.MAINTENANCE,
      is_read: false,
    })
    }

    if (existUnit.property?.admin) {
    await this.notificationService.create({
      user_id: existUnit.property.admin.id,
      message: `There is a new Maintainance Request from ${existUser.name}`,
      type: NotificationType.MAINTENANCE,
      is_read: false,
    })
  }
    return savedMaintainanceRequest;
  }

  async findAll() {
    return await this.maintainanceRequestRepository.find({relations:['tenant','unit']});
  }

  async findOne(id: string) {
    return await this.maintainanceRequestRepository.findOne({where:{id},relations:['tenant','unit']});
  }

  async update(id: string, updateMaintainanceRequestDto: UpdateMaintainanceRequestDto) {
    return await this.maintainanceRequestRepository.update(id, updateMaintainanceRequestDto);
  }

  async remove(id: string) {
    return await this.maintainanceRequestRepository.delete(id);
  }
}
