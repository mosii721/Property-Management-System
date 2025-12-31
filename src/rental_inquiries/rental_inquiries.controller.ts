import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { RentalInquiriesService } from './rental_inquiries.service';
import { CreateRentalInquiryDto } from './dto/create-rental_inquiry.dto';
import { UpdateRentalInquiryDto } from './dto/update-rental_inquiry.dto';
import { Public } from 'src/auth/decorators/public.decorator';
import { RolesGuard } from 'src/auth/guards';


@UseGuards(RolesGuard)
@Controller('rental-inquiries')
export class RentalInquiriesController {
  constructor(private readonly rentalInquiriesService: RentalInquiriesService) {}

  @Public()
  @Post()
  create(@Body() createRentalInquiryDto: CreateRentalInquiryDto) {
    return this.rentalInquiriesService.create(createRentalInquiryDto);
  }

  @Get()
  findAll(@Query('name')name?:string) {
    if(name){
      return this.rentalInquiriesService.findAll(name)
    }
    return this.rentalInquiriesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rentalInquiriesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRentalInquiryDto: UpdateRentalInquiryDto) {
    return this.rentalInquiriesService.update(id, updateRentalInquiryDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rentalInquiriesService.remove(id);
  }
}
