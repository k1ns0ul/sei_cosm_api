import { ApiProperty } from '@nestjs/swagger';
import { IsString, Matches, Length, IsUppercase } from 'class-validator';
import { Transform } from 'class-transformer';

export class CosmosTransactionParamsDto {
  @ApiProperty({
    description: 'tx hash',
    example: 'ABC123...',
    pattern: '^[A-F0-9]{64}$',
  })
  @Transform(({ value }) => value.toUpperCase())
  @IsString({ message: 'must  be a string' })
  @Matches(/^[A-F0-9]{64}$/, {
    message: 'must beuppercase hex',
  })
  hash: string;
}
