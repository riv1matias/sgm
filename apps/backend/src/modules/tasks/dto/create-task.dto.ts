import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsBoolean, IsOptional, MaxLength } from 'class-validator';

export class CreateTaskDto {
  @ApiProperty({
    description: 'Dirección donde se realizará la tarea',
    example: 'Av. Corrientes 1234, CABA',
    maxLength: 500,
  })
  @IsString({ message: 'La dirección debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'La dirección es requerida' })
  @MaxLength(500, { message: 'La dirección no puede exceder 500 caracteres' })
  address!: string;

  @ApiProperty({
    description: 'Detalles de la tarea a realizar',
    example: 'Reparación de cableado de red en el edificio principal',
    maxLength: 2000,
  })
  @IsString({ message: 'Los detalles deben ser una cadena de texto' })
  @IsNotEmpty({ message: 'Los detalles son requeridos' })
  @MaxLength(2000, { message: 'Los detalles no pueden exceder 2000 caracteres' })
  details!: string;

  @ApiProperty({
    description: 'ID del proveedor asignado',
    example: 'prov_123456',
  })
  @IsString({ message: 'El ID del proveedor debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'El proveedor es requerido' })
  providerId!: string;

  @ApiProperty({
    description: 'ID de la región',
    example: 'reg_123456',
  })
  @IsString({ message: 'El ID de la región debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'La región es requerida' })
  regionId!: string;

  @ApiProperty({
    description: 'Indica si es un siniestro',
    example: false,
    required: false,
  })
  @IsBoolean({ message: 'isSiniestro debe ser un valor booleano' })
  @IsOptional()
  isSiniestro?: boolean = false;

  @ApiProperty({
    description: 'Número de orden de siniestro',
    example: 'SIN-2024-001',
    required: false,
  })
  @IsString({ message: 'El número de orden de siniestro debe ser una cadena de texto' })
  @IsOptional()
  siniestroOrder?: string;

  @ApiProperty({
    description: 'Código EBOS',
    example: 'EBOS-001',
    required: false,
  })
  @IsString({ message: 'El código EBOS debe ser una cadena de texto' })
  @IsOptional()
  ebos?: string;
}
