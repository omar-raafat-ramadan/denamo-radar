import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Matches } from 'class-validator';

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
    description: 'Password must be at least 8 characters long and include uppercase, lowercase, a number, and a special character',
  })
  @IsString()
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/, { message: 'Password must be at least 8 characters long and include uppercase, lowercase, a number, and a special character' })
  password: string;

  @ApiProperty({
    example: 'StrongP@ss1',
    description: 'Must match password',
  })
  @IsString()
  @IsNotEmpty({ message: 'Password confirmation is required' })
  confirmPassword: string;
}
