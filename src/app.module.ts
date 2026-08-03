import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from "@nestjs/config";
import { CacheModule } from '@nestjs/cache-manager';
import { redisStore } from 'cache-manager-redis-yet';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

     CacheModule.registerAsync({
      isGlobal: true,
      useFactory: async () => ({
        store: await redisStore({
          socket: {
            host: 'localhost',
            port: 6379,
          },
        }),
        ttl: 60, // seconds
      }),
    }),

    // Primary Connection
    TypeOrmModule.forRootAsync({
      name: 'primary',
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        name: 'primary',
        type: 'mysql',
        host: config.get('PRIMARY_DB_HOST'),
        port: Number(config.get('PRIMARY_DB_PORT')),
        username: config.get('PRIMARY_DB_USERNAME'),
        password: config.get('PRIMARY_DB_PASSWORD'),
        database: config.get('PRIMARY_DB_DATABASE'),
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),

    // Replica Connection
    TypeOrmModule.forRootAsync({
      name: 'replica',
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        name: 'replica',
        type: 'mysql',
        host: config.get('REPLICA_DB_HOST'),
        port: Number(config.get('REPLICA_DB_PORT')),
        username: config.get('REPLICA_DB_USERNAME'),
        password: config.get('REPLICA_DB_PASSWORD'),
        database: config.get('REPLICA_DB_DATABASE'),
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),
    UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
