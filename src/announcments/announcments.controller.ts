import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { AnnouncmentsService } from './announcments.service';
import { CreateAnnouncmentDto } from './dto/create-announcment.dto';
import { UpdateAnnouncmentDto } from './dto/update-announcment.dto';

@Controller('announcments')
export class AnnouncmentsController {
  constructor(private readonly announcmentsService: AnnouncmentsService) {}

  @Post()
  create(@Body() createAnnouncmentDto: CreateAnnouncmentDto) {
    return this.announcmentsService.create(createAnnouncmentDto);
  }

  @Get()
  findAll(@Query('title')title?:string) {
    if(title){
      return this.announcmentsService.findAll(title)
    }
    return this.announcmentsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.announcmentsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAnnouncmentDto: UpdateAnnouncmentDto) {
    return this.announcmentsService.update(id, updateAnnouncmentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.announcmentsService.remove(id);
  }
}
