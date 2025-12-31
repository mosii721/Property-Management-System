import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { InquiryStatus } from "../entities/rental_inquiry.entity";

export class CreateRentalInquiryDto {
    @IsString()
    unit_id:string;

    @IsString()
    property_id:string;

    @IsString()
    @IsNotEmpty()
    name:string;

    @IsEmail()
    @IsNotEmpty()
    email:string;

    @IsString()
    @IsNotEmpty()
    phone:string;

    @IsString()
    @IsOptional()
    message?:string;

    @IsEnum(InquiryStatus)
    status:InquiryStatus = InquiryStatus.NEW
}
