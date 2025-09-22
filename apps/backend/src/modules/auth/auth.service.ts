import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs';

import { PrismaService } from '../database/prisma.service';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { JwtPayload } from '@sgm/shared';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  /**
   * Valida las credenciales del usuario
   */
  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.prisma.user.findUnique({
      where: { email },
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
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    // Verificar si la contraseña ha expirado
    const passwordExpiryDays = this.configService.get<number>('PASSWORD_EXPIRY_DAYS', 30);
    const passwordExpiryDate = new Date(user.passwordLastChangedAt);
    passwordExpiryDate.setDate(passwordExpiryDate.getDate() + passwordExpiryDays);

    if (new Date() > passwordExpiryDate) {
      throw new UnauthorizedException('La contraseña ha expirado. Debe cambiarla.');
    }

    const { passwordHash, ...result } = user;
    return result;
  }

  /**
   * Inicia sesión y genera JWT
   */
  async login(loginDto: LoginDto) {
    const user = await this.validateUser(loginDto.email, loginDto.password);

    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role.name,
      regions: user.regions.map(region => region.id),
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + (60 * 60), // 1 hora
    };

    const accessToken = this.jwtService.sign(payload);

    return {
      accessToken,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role.name,
        regions: user.regions,
        forcePasswordChange: user.forcePasswordChange,
      },
    };
  }

  /**
   * Cambia la contraseña del usuario
   */
  async changePassword(userId: string, changePasswordDto: ChangePasswordDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new UnauthorizedException('Usuario no encontrado');
    }

    // Verificar contraseña actual
    const isCurrentPasswordValid = await bcrypt.compare(
      changePasswordDto.currentPassword,
      user.passwordHash,
    );

    if (!isCurrentPasswordValid) {
      throw new BadRequestException('La contraseña actual es incorrecta');
    }

    // Validar nueva contraseña
    this.validatePassword(changePasswordDto.newPassword);

    // Hash de la nueva contraseña
    const saltRounds = this.configService.get<number>('BCRYPT_ROUNDS', 12);
    const hashedPassword = await bcrypt.hash(changePasswordDto.newPassword, saltRounds);

    // Actualizar contraseña
    await this.prisma.user.update({
      where: { id: userId },
      data: {
        passwordHash: hashedPassword,
        passwordLastChangedAt: new Date(),
        forcePasswordChange: false,
      },
    });

    return { message: 'Contraseña cambiada exitosamente' };
  }

  /**
   * Cierra sesión (invalidación de token se maneja en el frontend)
   */
  async logout(userId: string) {
    // En una implementación más robusta, aquí se podría
    // agregar el token a una blacklist
    return { message: 'Sesión cerrada exitosamente' };
  }

  /**
   * Valida que la contraseña cumpla con los requisitos
   */
  private validatePassword(password: string): void {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[@$!%*?&]/.test(password);

    if (password.length < minLength) {
      throw new BadRequestException(`La contraseña debe tener al menos ${minLength} caracteres`);
    }

    if (!hasUpperCase) {
      throw new BadRequestException('La contraseña debe contener al menos una letra mayúscula');
    }

    if (!hasLowerCase) {
      throw new BadRequestException('La contraseña debe contener al menos una letra minúscula');
    }

    if (!hasNumbers) {
      throw new BadRequestException('La contraseña debe contener al menos un número');
    }

    if (!hasSpecialChar) {
      throw new BadRequestException('La contraseña debe contener al menos un carácter especial (@$!%*?&)');
    }
  }
}
