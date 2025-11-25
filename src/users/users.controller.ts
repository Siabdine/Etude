import { Controller, Get, Post, Body } from '@nestjs/common';
import { UserService } from './users.service';
import { User } from './user.entity';

@Controller('users')
export class UsersController {
  constructor(private readonly userService: UserService) {}

  // Récupérer tous les utilisateurs
  @Get()
  async getAllUsers(): Promise<User[]> {
    return this.userService.findAll();
  }

  // Créer un utilisateur (inscription)
  @Post('register')
  async register(
    @Body() body: { nom: string; email: string; password: string },
  ): Promise<User> {
    return this.userService.createUser({
      nom: body.nom,
      email: body.email,
      password: body.password,
    });
  }
}
