import { ApiProperty } from "@nestjs/swagger";

export class CreateAuthDto {
    @ApiProperty({
        description: 'The email of the user',
        example: 'test@yourparts.com',
    })
    email: string;

    @ApiProperty({
        description: 'The password of the user',
        example: 'password',
    })
    password: string;
}
