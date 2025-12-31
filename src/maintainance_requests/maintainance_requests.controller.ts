import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { MaintainanceRequestsService } from './maintainance_requests.service';
import { CreateMaintainanceRequestDto } from './dto/create-maintainance_request.dto';
import { UpdateMaintainanceRequestDto } from './dto/update-maintainance_request.dto';
import { RolesGuard } from 'src/auth/guards';

@UseGuards(RolesGuard)
@Controller('maintainance-requests')
export class MaintainanceRequestsController {
  constructor(private readonly maintainanceRequestsService: MaintainanceRequestsService) {}

  @Post()
  create(@Body() createMaintainanceRequestDto: CreateMaintainanceRequestDto) {
    return this.maintainanceRequestsService.create(createMaintainanceRequestDto);
  }

  @Get()
  findAll() {
    return this.maintainanceRequestsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.maintainanceRequestsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateMaintainanceRequestDto: UpdateMaintainanceRequestDto) {
    return this.maintainanceRequestsService.update(id, updateMaintainanceRequestDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.maintainanceRequestsService.remove(id);
  }
}
