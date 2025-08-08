import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user/entity/user.entity';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: '10.102.32.204',
      port: 5432,
      username: 'trainer',
      password: 'PG_trained',
      database: 'training',
      entities: [User],
      synchronize: true,
      logging: true,
    }),
    UserModule,
    AuthModule, // Import AuthModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
