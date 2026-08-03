import { Controller, Get, Post, Body, Patch, Param } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserReadService } from './user-read.service';
import { UserWriteService } from './user-write.service';

@Controller('users')
export class UsersController {
  constructor(
    private readonly readService: UserReadService,
    private readonly writeService: UserWriteService,
  ) {}

  @Post()
  create(@Body() dto: CreateUserDto) {
    return this.writeService.create(dto);
  }

  @Get()
  findAll() {
    return this.readService.findAll();
  }

  @Patch(':id')
  update(
    @Param('id') id: number,
    @Body() dto: UpdateUserDto,
  ) {
    return this.writeService.update(id, dto);
  }
}
