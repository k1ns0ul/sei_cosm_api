import { ApiProperty } from '@nestjs/swagger';

export class CosmosTransactionDto {
  @ApiProperty({ example: 'A2321D...', description: 'tx hash' })
  hash: string;

  @ApiProperty({ example: 1000, description: 'block height' })
  height: number;

  @ApiProperty({ description: 'tx timestamp'})
  time: string;

  @ApiProperty({ example: '1000', description: 'gas used' })
  gasUsed: string;

  @ApiProperty({ example: '1000', description: 'gas wanted' })
  gasWanted: string;

  @ApiProperty({ example: '1000', description: 'tx fee' })
  fee: string;

  @ApiProperty({ example: 'andr21...', description: 'sender address' })
  sender: string | null;
}
