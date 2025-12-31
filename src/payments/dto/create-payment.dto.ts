import { IsEnum, IsNumber, IsOptional, IsString } from "class-validator";
import { PaymentMethod, PaymentStatus } from "../entities/payment.entity";

export class CreatePaymentDto {
    @IsString()
    @IsOptional()
    tenant_id?:string;

    @IsString()
    @IsOptional()
    lease_id?:string;

    @IsString()
    @IsOptional()
    landlord_id?:string;

    @IsString()
    @IsOptional()
    property_id?:string;

    @IsString()
    transactionId: string;

    @IsNumber()
    amount:number;

    @IsEnum(PaymentStatus)
    status:PaymentStatus = PaymentStatus.PENDING;

    @IsEnum(PaymentMethod)
    method:PaymentMethod = PaymentMethod.CASH;
}
