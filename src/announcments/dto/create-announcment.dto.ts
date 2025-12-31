import { IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class CreateAnnouncmentDto {
    @IsString()
    @IsNotEmpty()
    @MinLength(5)
    @MaxLength(100)
    title:string;

    @IsString()
    @IsNotEmpty()
    @MinLength(50)
    @MaxLength(2000)
    content:string;

    @IsString()
    created_by:string;

    @IsString()
    property_id:string;
}
