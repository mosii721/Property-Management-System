import { IsEnum, IsNumber, IsOptional, IsString, Max, MaxLength, Min, MinLength } from "class-validator";
import { UnitStatus } from "../entities/unit.entity";

export class CreateUnitDto {
    @IsString()
    property_id:string;

    @IsString()
    @IsOptional()
    tenant_id?:string

    @IsString()
    unit_number:string;

    @IsString()
    @MinLength(50)
    @MaxLength(3000)
    description:string;

    @IsNumber()
    rent:number;

    @IsNumber()
    @Min(0)
    @Max(15)
    bedrooms:number;

    @IsString()
    @IsOptional()
    photo?:string;

    @IsNumber()
    @Min(0)
    @Max(15)
    bathrooms:number;

    @IsNumber()
    square_feet:number;

    @IsEnum(UnitStatus)
    status:UnitStatus = UnitStatus.VACANT
}
