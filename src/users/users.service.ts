import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User, UserRole } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async createUser(data: { nom: string; email: string; password: string }) {
    const existing = await this.userRepository.findOneBy({ email: data.email });
    if (existing) throw new Error('Email déjà utilisé');

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = this.userRepository.create({
      nom: data.nom,
      email: data.email,
      password: hashedPassword,
      role: UserRole.ETUDIANT, // rôle fixe
    });

    return this.userRepository.save(user);
  }

  async findAll(): Promise<User[]> {
    return this.userRepository.find();
  }

  // ✅ Nouvelle méthode pour AuthService
  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOneBy({ email });
  }
}
