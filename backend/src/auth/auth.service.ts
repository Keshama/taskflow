import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { compare, hash } from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    if (await this.users.findByEmailWithPassword(dto.email)) {
      throw new ConflictException('Email sudah terdaftar');
    }
    const passwordHash = await hash(dto.password, 10);
    const user = await this.users.create(dto.name, dto.email, passwordHash);
    return this.buildResponse(user.id, user.name, user.email);
  }

  async login(dto: LoginDto) {
    const user = await this.users.findByEmailWithPassword(dto.email);
    if (!user || !(await compare(dto.password, user.passwordHash))) {
      throw new UnauthorizedException('Email atau password salah');
    }
    return this.buildResponse(user.id, user.name, user.email);
  }

  async profile(userId: number) {
    const user = await this.users.findById(userId);
    if (!user) throw new UnauthorizedException('User tidak ditemukan');
    return user;
  }

  private async buildResponse(id: number, name: string, email: string) {
    const accessToken = await this.jwt.signAsync({ sub: id });
    return { accessToken, user: { id, name, email } };
  }
}