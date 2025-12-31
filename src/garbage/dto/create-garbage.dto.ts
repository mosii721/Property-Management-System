import { IsString, IsNotEmpty, IsNumber } from 'class-validator';

export class CreateGarbageDto {
  @IsString()
  @IsNotEmpty()
  day: string;

  @IsString()
  @IsNotEmpty()
  time: string;

  @IsNumber()
  @IsNotEmpty()
  property_id: string;
}
