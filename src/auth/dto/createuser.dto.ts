import { Transform } from 'class-transformer';
import {
  isAlphanumeric,
  IsAlphanumeric,
  IsEmail,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateUserDto {
  @IsString()
  // @IsNumber()
  // @isAlphanumeric()
  // @Transform(({value}) => value.toUpperCase())
  name: string;
  @IsEmail()
  email: string;
  @IsString()
  phoneNumber: string;
}

export class UpdateUserDto {
  @IsString()
  @IsOptional()
  name?: string;
  @IsEmail()
  email: string;
  @IsString()
  phoneNumber?: string;
}
