import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsUUID, Matches } from 'class-validator';

export class RegisterDto {
  @ApiProperty({
    example: 'employee@yourparts.com',
    description: 'Company email address (must end with @yourparts.com)',
  })
  @IsEmail({}, { message: 'Please enter a valid company email address' })
  @Matches(/^[^@\s]+@yourparts\.com$/i, {
    message: 'Only @yourparts.com email addresses are allowed',
  })
  email: string;

  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000',
    description: 'Selected department ID',
  })
  @IsUUID('4', { message: 'Please select a valid department' })
  departmentId: string;
}
