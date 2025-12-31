import { PartialType } from '@nestjs/mapped-types';
import { CreateAnnouncmentDto } from './create-announcment.dto';

export class UpdateAnnouncmentDto extends PartialType(CreateAnnouncmentDto) {}
