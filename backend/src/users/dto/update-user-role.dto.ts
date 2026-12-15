import { ApiProperty } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { IsEnum } from 'class-validator';

export class UpdateUserRoleDto {
  @ApiProperty({
    enum: Role,
    description: 'Role to assign to the user',
  })
  @IsEnum(Role)
  role: Role;
}
