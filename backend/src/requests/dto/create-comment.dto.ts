import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateCommentDto {
  @ApiProperty({
    example: 'Could you please attach a screenshot of the error banner?',
    description: 'Comment text',
  })
  @IsString()
  @IsNotEmpty({ message: 'Comment body is required' })
  @MaxLength(3000)
  body!: string;
}
