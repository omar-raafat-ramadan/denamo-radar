import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Matches } from 'class-validator';
import {
  PASSWORD_POLICY_MESSAGE,
  PASSWORD_POLICY_REGEX,
} from '../utils/password.util.js';

export class CreatePasswordDto {
  @ApiProperty({
    example: 'a1b2c3d4e5f6...',
    description: 'Verification token received via email',
  })
  @IsString()
  @IsNotEmpty({ message: 'Verification token is required' })
  token: string;

  @ApiProperty({
    example: 'StrongP@ss1',
    description: PASSWORD_POLICY_MESSAGE,
  })
  @IsString()
  @Matches(PASSWORD_POLICY_REGEX, { message: PASSWORD_POLICY_MESSAGE })
  password: string;

  @ApiProperty({
    example: 'StrongP@ss1',
    description: 'Must match password',
  })
  @IsString()
  @IsNotEmpty({ message: 'Password confirmation is required' })
  confirmPassword: string;
}
