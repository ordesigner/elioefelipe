import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwt: JwtService) {}

  async registerProfessional(input: {
    name: string;
    email: string;
    password: string;
    crp: string;
    phone: string;
    bio?: string;
  }) {
    const existing = await this.prisma.user.findUnique({ where: { email: input.email } });
    if (existing) {
      throw new UnauthorizedException('Email already in use');
    }
    const passwordHash = await bcrypt.hash(input.password, 10);
    const user = await this.prisma.user.create({
      data: {
        name: input.name,
        email: input.email,
        password: passwordHash,
        role: 'professional',
        professional: {
          create: {
            crp: input.crp,
            phone: input.phone,
            bio: input.bio,
          },
        },
      },
      include: { professional: true },
    });
    const token = await this.jwt.signAsync({ sub: user.id, role: user.role });
    return { token, userId: user.id, professionalId: user.professional?.id };
  }

  async validateUser(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) throw new UnauthorizedException('Invalid credentials');
    return user;
  }

  async login(email: string, password: string) {
    const user = await this.validateUser(email, password);
    const token = await this.jwt.signAsync({ sub: user.id, role: user.role });
    return { token };
  }
}

