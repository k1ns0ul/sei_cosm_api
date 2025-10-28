import { ApiProperty } from '@nestjs/swagger';
import { IsString, Matches, Length } from 'class-validator';

export class EvmTransactionParamsDto {
  @ApiProperty({
    description: 'tx hash',
    example: '0x..',
    pattern: '^0x[a-fA-F0-9]{64}$',
  })
  @IsString({ message: 'must be a string' })
  @Matches(/^0x[a-fA-F0-9]{64}$/, {
    message: 'must b a valid tx hash',
  })
  hash: string;
}
