import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean } from 'class-validator';

export class UpdateUserStatusDto {
  @ApiProperty({
    example: false,
    description: 'Set true to activate or false to deactivate the user',
  })
  @IsBoolean()
  isActive: boolean;
}
