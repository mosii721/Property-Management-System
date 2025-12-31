import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { GarbageService } from './garbage.service';
import { CreateGarbageDto } from './dto/create-garbage.dto';
import { UpdateGarbageDto } from './dto/update-garbage.dto';
import { RolesGuard } from 'src/auth/guards';

@UseGuards(RolesGuard)
@Controller('garbage')
export class GarbageController {
  constructor(private readonly garbageService: GarbageService) {}

  @Post()
  create(@Body() createGarbageDto: CreateGarbageDto) {
    return this.garbageService.create(createGarbageDto);
  }

  @Get()
  findAll() {
    return this.garbageService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.garbageService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateGarbageDto: UpdateGarbageDto) {
    return this.garbageService.update(id, updateGarbageDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.garbageService.remove(id);
  }
}
