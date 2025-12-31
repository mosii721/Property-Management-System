import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Property } from 'src/properties/entities/property.entity';
import { User } from 'src/users/entities/user.entity';
import { Lease } from 'src/leases/entities/lease.entity';
import { Payment } from './entities/payment.entity';
import { NotificationsService } from 'src/notifications/notifications.service';
import { NotificationType } from 'src/notifications/entities/notification.entity';

@Injectable()
export class PaymentsService {

  constructor(@InjectRepository(Payment) private readonly paymentRepository:Repository<Payment>,
  @InjectRepository(Lease) private readonly leaseRepository:Repository<Lease>,
  @InjectRepository(User) private readonly userRepository:Repository<User>,
  @InjectRepository(Property) private readonly propertyRepository:Repository<Property>,
  private readonly  notificationService: NotificationsService){}

  async create(createPaymentDto: CreatePaymentDto) {
    let existTenant: User | null = null
        if(createPaymentDto.tenant_id){
          existTenant = await this.userRepository.findOne({where:{id:createPaymentDto.tenant_id}})
          if(!existTenant){
            throw new NotFoundException(`Tenant with id ${createPaymentDto.tenant_id} not found`)
          }
        }

    let existLandlord: User | null = null
        if(createPaymentDto.landlord_id){
          existLandlord = await this.userRepository.findOne({where:{id:createPaymentDto.landlord_id}})
          if(!existLandlord){
            throw new NotFoundException(`Landlord with id ${createPaymentDto.landlord_id} not found`)
          }
        }

    let existLease: Lease | null = null
        if(createPaymentDto.lease_id){
          existLease = await this.leaseRepository.findOne({where:{id:createPaymentDto.lease_id}, relations:['tenant','unit','unit.property','unit.property.admin','unit.property.landlord']})
          if(!existLease){
            throw new NotFoundException(`Lease with id ${createPaymentDto.lease_id} not found`)
          }

          if(existLease && existLease.tenant.id !== createPaymentDto.tenant_id){
                  throw new BadRequestException('Lease does not belong to this user');
                }
        }

    let existProperty: Property | null = null
        if(createPaymentDto.property_id){
          existProperty = await this.propertyRepository.findOne({where:{id:createPaymentDto.property_id}, relations:['landlord','admin']})
          if(!existProperty){
            throw new NotFoundException(`Property with id ${createPaymentDto.property_id} not found`)
          }

          if(existProperty && existProperty.landlord.id !== createPaymentDto.landlord_id){
                  throw new BadRequestException('Property does not belong to this user');
                }
        }

        const newPayment = this.paymentRepository.create({
          transactionId: createPaymentDto.transactionId,
          amount: createPaymentDto.amount,
          status: createPaymentDto.status,
          method: createPaymentDto.method,
          lease: existLease ?? undefined,
          tenant: existTenant ?? undefined,
          landlord: existLandlord ?? undefined,
          property: existProperty ?? undefined,
        })
    const savedPayment = await this.paymentRepository.save(newPayment)

    if(existTenant?.id){
      await this.notificationService.create({
        user_id: existLease!.unit.property.landlord.id,
        message: `There is a new Payment for unit  ${existLease?.unit.unit_number} by ${existTenant?.name}`,
        type: NotificationType.PAYMENT,
        is_read: false,
      })
      }

    if(existTenant?.id){
      await this.notificationService.create({
        user_id: existLease!.unit.property.admin.id,
        message: `There is a new Payment for unit  ${existLease?.unit.unit_number} by ${existTenant?.name}`,
        type: NotificationType.PAYMENT,
        is_read: false,
      })
      }

    if(existLandlord?.id){
      await this.notificationService.create({
        user_id: existProperty!.admin.id,
        message: `There is a new Payment for unit  ${existProperty?.name} by ${existLandlord?.name}`,
        type: NotificationType.PAYMENT,
        is_read: false,
      })
      }    
    return savedPayment;
  }

  async findAll() {
    return await this.paymentRepository.find({relations:['lease','tenant','landlord','property']});
  }

  async findOne(id: string) {
    return await this.paymentRepository.findOne({where:{id},relations:['lease','tenant','landlord','property']});
  }

  async update(id: string, updatePaymentDto: UpdatePaymentDto) {
    return await this.paymentRepository.update(id, updatePaymentDto);
  }

  async remove(id: string) {
    return await this.paymentRepository.delete(id);
  }
}
