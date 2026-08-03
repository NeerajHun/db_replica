import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { UserReadService } from './user-read.service';
import { UserWriteService } from './user-write.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([User], 'primary'),
    TypeOrmModule.forFeature([User], 'replica'),
  ],
  controllers: [UsersController],
  providers: [UsersService, UserReadService, UserWriteService],
})
export class UsersModule {}
