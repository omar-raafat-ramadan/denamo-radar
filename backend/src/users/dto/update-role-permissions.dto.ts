import { ApiProperty } from '@nestjs/swagger';
import { ArrayUnique, IsArray, IsEnum } from 'class-validator';
import { Permission } from '../../auth/permissions/permissions.constants.js';

export class UpdateRolePermissionsDto {
  @ApiProperty({
    enum: Permission,
    isArray: true,
    description:
      'Complete set of permissions to grant to the role. Replaces the existing set.',
    example: [Permission.REQUESTS_CREATE, Permission.REQUESTS_READ_OWN],
  })
  @IsArray()
  @ArrayUnique()
  @IsEnum(Permission, { each: true })
  permissions!: Permission[];
}
