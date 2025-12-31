import { PartialType } from '@nestjs/mapped-types';
import { CreateMaintainanceRequestDto } from './create-maintainance_request.dto';

export class UpdateMaintainanceRequestDto extends PartialType(CreateMaintainanceRequestDto) {}
