import { PartialType } from '@nestjs/swagger';
import { CreateGarbageDto } from './create-garbage.dto';

export class UpdateGarbageDto extends PartialType(CreateGarbageDto) {}
