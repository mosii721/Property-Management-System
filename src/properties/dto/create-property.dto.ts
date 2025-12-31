import { IsNotEmpty, IsNumber, IsObject, IsOptional, IsString, MaxLength, MinLength, ValidateNested } from "class-validator";
import { Type } from "class-transformer";

export class LocationDto {
    @IsNumber()
    @IsNotEmpty()
    latitude: number;

    @IsNumber()
    @IsNotEmpty()
    longitude: number;

    @IsString()
    @IsNotEmpty()
    address: string;
}

export class CreatePropertyDto {
    @IsString()
    @IsOptional()
    admin_id?:string;

    @IsString()
    landlord_id:string;

    @IsString()
    @IsOptional()
    @MinLength(50)
    @MaxLength(2000)
    description?:string;

    @IsString()
    name:string;

    @IsObject()
    @ValidateNested()
    @Type(() => LocationDto)
    location: LocationDto;

    @IsString()
    @IsOptional()
    photo?:string;
}
