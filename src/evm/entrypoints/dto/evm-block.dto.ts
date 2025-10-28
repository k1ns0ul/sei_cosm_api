import { ApiProperty } from '@nestjs/swagger';

export class EvmBlockDto {
  @ApiProperty({ example: 1000, description: 'block height' })
  height: number;

  @ApiProperty({ example: '0x..', description: 'block hash' })
  hash: string;

  @ApiProperty({ example: '0x...', description: 'parent block hash' })
  parentHash: string;

  @ApiProperty({ example: '1000', description: 'gas limit' })
  gasLimit: string;

  @ApiProperty({ example: '1000', description: 'gas used' })
  gasUsed: string;

  @ApiProperty({ example: 128, description: 'block size' })
  size: number;
}
