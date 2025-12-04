import { IsNotEmpty, IsIn, IsNumber, IsBoolean, IsString, MaxLength, Min, Max, IsOptional } from 'class-validator';
import { SENIORITY_LEVELS, SeniorityLevel } from '@common/constants/seniority.constants';

export class CreateCandidateDto {
  @IsString({ message: 'El nombre debe ser un texto' })
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @MaxLength(100, { message: 'El nombre no puede exceder 100 caracteres' })
  name: string;

  @IsString({ message: 'El apellido debe ser un texto' })
  @IsNotEmpty({ message: 'El apellido es obligatorio' })
  @MaxLength(100, { message: 'El apellido no puede exceder 100 caracteres' })
  surname: string;

  @IsOptional()
  @IsIn(SENIORITY_LEVELS, { message: 'La antiguedad debe ser junior o senior' })
  seniority?: SeniorityLevel;

  @IsOptional()
  @IsNumber({}, { message: 'Los años deben ser un número' })
  @Min(0, { message: 'Los años no pueden ser negativos' })
  @Max(80, { message: 'Los años no pueden exceder 80' })
  years?: number;

  @IsOptional()
  @IsBoolean({ message: 'La disponibilidad debe ser verdadero o falso' })
  availability?: boolean;
}
