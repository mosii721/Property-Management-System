import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUnitDto } from './dto/create-unit.dto';
import { UpdateUnitDto } from './dto/update-unit.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { Unit } from './entities/unit.entity';
import { Property } from 'src/properties/entities/property.entity';

@Injectable()
export class UnitsService {

  constructor(@InjectRepository(User) private readonly userRepository:Repository<User>,
    @InjectRepository(Unit) private readonly unitRepository:Repository<Unit>,
    @InjectRepository(Property) private readonly propertyRepository:Repository<Property>,){}

  async create(createUnitDto: CreateUnitDto) {
    const existProperty = await this.propertyRepository.findOne({where:{id:createUnitDto.property_id}})
        if(!existProperty){
          throw new NotFoundException(`Property with id ${createUnitDto.property_id} not found`)
        }

    let existTenant: User | null = null
      if(createUnitDto.tenant_id){
        existTenant = await this.userRepository.findOne({where:{id:createUnitDto.tenant_id}})
        if(!existTenant){
          throw new NotFoundException(`Tenant with id ${createUnitDto.tenant_id} not found`)
        }
      }

      const newUnit = this.unitRepository.create({
        unit_number: createUnitDto.unit_number,
        description: createUnitDto.description,
        rent: createUnitDto.rent,
        bedrooms: createUnitDto.bedrooms,
        photo: createUnitDto.photo,
        bathrooms: createUnitDto.bathrooms,
        square_feet: createUnitDto.square_feet,
        status: createUnitDto.status,
        property: existProperty,
        tenant: existTenant ?? undefined,
      })

      const savedUnit = await this.unitRepository.save(newUnit)
    return savedUnit;
  }

  async findAll(unit_number?:string) {
   if(unit_number){
      return await this.unitRepository.find({
        where:{unit_number},
        select:['id','bedrooms','bathrooms','square_feet','rent','description','status','createdAt'],
        relations:['complaints','lease','maintainanceRequests','rentalInquiries','tenant','property']
      })
    }else{
      return await this.unitRepository.find({
        select:['id','bedrooms','bathrooms','square_feet','rent','description','status','createdAt'],
        relations:['unit','property']
      })
    }
  }
  

  async findOne(id: string) {
    return await this.unitRepository.findOne({where:{id},relations:['complaints','lease','maintainanceRequests','rentalInquiries','tenant','property']});
  }

  async update(id: string, updateUnitDto: UpdateUnitDto) {
    return await this.unitRepository.update(id, updateUnitDto);
  }

  async remove(id: string) {
    return await this.unitRepository.delete(id);
  }
}
