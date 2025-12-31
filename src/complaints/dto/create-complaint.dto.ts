import { IsEnum, IsNumber, IsOptional, IsString, Max, MaxLength, Min, MinLength } from "class-validator";
import { ComplaintStatus, ComplaintType } from "../entities/complaint.entity";

export class CreateComplaintDto {
    @IsString()
    tenant_id:string;

    @IsString()
    @IsOptional()
    unit_id?:string;

    @IsString()
    property_id:string;

    @IsString()
    @MinLength(50)
    @MaxLength(2000)
    description:string;

    @IsString()
    @IsOptional()
    photo?:string;

    @IsString()
    @IsOptional()
    resolved_at?:string;

    @IsNumber()
    @IsOptional()
    @Min(0)
    @Max(5)
    rating?: number;

    @IsEnum(ComplaintStatus)
    status:ComplaintStatus = ComplaintStatus.PENDING;

    @IsEnum(ComplaintType)
    type:ComplaintType = ComplaintType.OTHER;
}
