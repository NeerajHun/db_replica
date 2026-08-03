import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';

@Injectable()
export class UserReadService {
  constructor(
    @InjectRepository(User, 'replica')
    private readonly repository: Repository<User>,
    @Inject(CACHE_MANAGER)
    private cacheManager: Cache,
  ) {}

  async findAll() {
    return this.repository.find();
  }

  async findOne(id: number) {
    const cacheKey = `user:${id}`;

    const cachedUser = await this.cacheManager.get(cacheKey);

    if (cachedUser) {
      console.log('Returned from cache');
      return cachedUser;
    }

    const user = await this.repository.findOneBy({ id });

    if (user) {
      await this.cacheManager.set(cacheKey, user,300000);
    }

    console.log('Returned from database');
    return user;
  }
}
