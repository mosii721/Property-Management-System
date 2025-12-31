import { IsEnum, IsNumber, IsOptional, IsString } from "class-validator";
import { LeaseStatus } from "../entities/lease.entity";

export class CreateLeaseDto {
    @IsString()
    tenant_id:string;

    @IsString()
    unit_id:string;

    @IsString()
    @IsOptional()
    property_id?:string;

    @IsString()
    start_date:string;

    @IsString()
    @IsOptional()
    end_date?:string;

    @IsEnum(LeaseStatus)
    status:LeaseStatus = LeaseStatus.ACTIVE;

    @IsNumber()
    rent_amount:number;
}
