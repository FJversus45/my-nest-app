import { Transform } from 'class-transformer';
import {
  isAlphanumeric,
  IsAlphanumeric,
  IsEmail,
  IsOptional,
  IsString,
} from 'class-validator';

export class MakePost {
  @IsString()
  title: string;
  @IsString()
  username: string;
  @IsString()
  body: string;
}
