import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CosmosBlockParamsDto {
  @ApiProperty({
    description: 'block heght',
    example: 28157640,
    minimum: 1,
  })
  @Type(() => Number)
  @IsInt({ message: 'must be int' })
  @Min(1, { message: 'must be > 0' })
  height: number;
}
