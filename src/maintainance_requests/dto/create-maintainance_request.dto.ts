import { IsEnum, IsOptional, IsString, MaxLength, MinLength } from "class-validator";
import { MaintainanceRequestStatus, MaintainanceRequestType } from "../entities/maintainance_request.entity";

export class CreateMaintainanceRequestDto {
    @IsString()
    tenant_id:string;

    @IsString()
    unit_id:string;

    @IsString()
    @MinLength(50)
    @MaxLength(2000)
    description:string;

    @IsString()
    @IsOptional()
    photo?:string;

    @IsString()
    @IsOptional()
    service_provider_name?:string;

    @IsString()
    @IsOptional()
    service_provider_number?:string;

    @IsEnum(MaintainanceRequestStatus)
    status:MaintainanceRequestStatus = MaintainanceRequestStatus.PENDING;

    @IsEnum(MaintainanceRequestType)
    type:MaintainanceRequestType = MaintainanceRequestType.OTHER;

    @IsString()
    @IsOptional()
    completed_at?:string;
}
