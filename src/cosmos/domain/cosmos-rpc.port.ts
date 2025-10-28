import { CosmosTransactionDto } from '../entrypoints/dto/cosmos-transaction.dto';
import { CosmosBlockDto } from '../entrypoints/dto/cosmos-block.dto';

export abstract class CosmosRpcPort {
  abstract getBlock(height: number): Promise<CosmosBlockDto>;
  abstract getTransaction(hash: string): Promise<CosmosTransactionDto>;
}
