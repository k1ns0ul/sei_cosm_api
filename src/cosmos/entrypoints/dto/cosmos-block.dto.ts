import { ApiProperty } from '@nestjs/swagger';

export class CosmosBlockDto {
  @ApiProperty({ example: 1000, description: 'block height' })
  height: number;

  @ApiProperty({
    description: 'block timestamp',
  })
  time: string;

  @ApiProperty({ example: 'A2B41.', description: 'block hash' })
  hash: string;

  @ApiProperty({ example: 'andrey123..', description: 'prp address' })
  proposedAddress: string;
}
