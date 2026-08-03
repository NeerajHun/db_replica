import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UserWriteService {
  constructor(
    @InjectRepository(User, 'primary')
    private readonly repository: Repository<User>,
  ) {}

  async create(dto: CreateUserDto) {
    const user = this.repository.create(dto);

    return this.repository.save(user);
  }

  async update(id: number, dto: UpdateUserDto) {
    await this.repository.update(id, dto);

    return this.repository.findOneBy({ id });
  }

  async delete(id: number) {
    return this.repository.delete(id);
  }
}
