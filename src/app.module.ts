import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CandidatesModule } from './candidates/candidates.module';
import { environment } from './environments/environment';

const { host, port, username, password, database, autoLoadEntities, synchronize, logging, logger } = environment.db;

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host,
      port,
      username,
      password,
      database,
      autoLoadEntities,
      synchronize,
      logging,
      logger,
    }),
    CandidatesModule,
  ],
})
export class AppModule { }
