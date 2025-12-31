import { PartialType } from '@nestjs/mapped-types';
import { CreateRentalInquiryDto } from './create-rental_inquiry.dto';

export class UpdateRentalInquiryDto extends PartialType(CreateRentalInquiryDto) {}
