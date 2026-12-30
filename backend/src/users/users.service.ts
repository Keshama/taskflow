import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly repo: Repository<User>,
  ) {}

  findById(id: number) {
    return this.repo.findOne({ where: { id } });
  }

  // khusus login, karena passwordHash disembunyikan secara default
  findByEmailWithPassword(email: string) {
    return this.repo.findOne({
      where: { email },
      select: { id: true, name: true, email: true, passwordHash: true },
    });
  }

  create(name: string, email: string, passwordHash: string) {
    return this.repo.save(this.repo.create({ name, email, passwordHash }));
  }
}