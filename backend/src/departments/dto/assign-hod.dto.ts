import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsUUID } from 'class-validator';

export class AssignHodDto {
  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000',
    nullable: true,
    description: 'Existing user ID to assign as HOD, or null to unassign',
  })
  @IsOptional()
  @IsUUID('4')
  hodId: string | null;
}
