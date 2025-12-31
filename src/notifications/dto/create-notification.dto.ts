import { IsBoolean, IsEnum, IsString } from "class-validator";
import { NotificationType } from "../entities/notification.entity";

export class CreateNotificationDto {
    @IsString()
    user_id:string;

    @IsString()
    message:string;

    @IsBoolean()
    is_read:boolean=false;

    @IsEnum(NotificationType)
    type:NotificationType = NotificationType.GENERAL;
}
