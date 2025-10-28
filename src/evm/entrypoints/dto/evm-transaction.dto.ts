import { ApiProperty } from '@nestjs/swagger';

export class EvmTransactionDto {
  @ApiProperty({ example: '0x...', description: 'tx hash' })
  hash: string;

  @ApiProperty({ example: '0x...', description: 'recipient address' })
  to: string | null;

  @ApiProperty({ example: '0x...', description: 'sender address' })
  from: string;

  @ApiProperty({ example: '1000', description: 'wei' })
  value: string;

  @ApiProperty({ example: '0x...', description: 'tx input data' })
  input: string;

  @ApiProperty({ example: '1000', description: 'max fee' })
  maxFeePerGas: string | null;

  @ApiProperty({ example: '1000', description: 'prioritu fee'})
  maxPriorityFeePerGas: string | null;

  @ApiProperty({ example: '1000', description: 'gas price' })
  gasPrice: string | null;
}
