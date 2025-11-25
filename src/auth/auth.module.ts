import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserService } from '../users/users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../users/user.entity';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]), // permet d'utiliser UserService
    JwtModule.register({ secret: 'SECRET' }),
    // supprime UserModule si tu ne l'as pas créé
  ],
  controllers: [AuthController],
  providers: [AuthService, UserService],
})
export class AuthModule {}
