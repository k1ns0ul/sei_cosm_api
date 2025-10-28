import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class EvmBlockParamsDto {
  @ApiProperty({
    description: 'bblck height as numb',
    example: 175579871,
    minimum: 1,
  })
  @Type(() => Number)
  @IsInt({ message: 'integer!!' })
  @Min(1, { message: 'must be > 0' })
  height: number;
}
