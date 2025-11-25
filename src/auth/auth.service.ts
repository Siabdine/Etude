import { Injectable } from '@nestjs/common';
import { UserService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { UserRole } from '../users/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  // Inscription
  async register(data: { nom: string; email: string; password: string }) {
    try {
      const user = await this.userService.createUser(data);
      return { success: true, data: user };
    } catch (err) {
      return { success: false, message: err.message };
    }
  }

  // Login
  async login(email: string, password: string) {
    const user = await this.userService.findByEmail(email);
    if (!user) throw new Error('Utilisateur non trouvé');

    const passwordValid = await bcrypt.compare(password, user.password);
    if (!passwordValid) throw new Error('Mot de passe incorrect');

    const payload = { email: user.email, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
      user,
    };
  }
}
