import { IsBoolean, IsOptional, IsString } from "class-validator";

export class CreateMessageDto {
    @IsString()
    sender_id:string;

    @IsString()
    receiver_id:string;

    @IsString()
    content:string;

    @IsString()
    @IsOptional()
    photo?:string;

    @IsBoolean()
    is_read:boolean=false;
}
