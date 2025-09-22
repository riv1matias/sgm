import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

import { PrismaService } from '../../database/prisma.service';
import { JwtPayload } from '@sgm/shared';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET'),
    });
  }

  async validate(payload: JwtPayload) {
    const user = await this.prisma.user.findUnique({
      where: { id: payload.sub },
      include: {
        role: {
          include: {
            permissions: true,
          },
        },
        regions: true,
      },
    });

    if (!user || !user.isActive) {
      throw new UnauthorizedException('Usuario no encontrado o inactivo');
    }

    // Verificar si la contraseña ha expirado
    const passwordExpiryDays = this.configService.get<number>('PASSWORD_EXPIRY_DAYS', 30);
    const passwordExpiryDate = new Date(user.passwordLastChangedAt);
    passwordExpiryDate.setDate(passwordExpiryDate.getDate() + passwordExpiryDays);

    if (new Date() > passwordExpiryDate) {
      throw new UnauthorizedException('La contraseña ha expirado. Debe cambiarla.');
    }

    return {
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role.name,
      regions: user.regions.map(region => region.id),
      permissions: user.role.permissions.map(permission => permission.action),
    };
  }
}
