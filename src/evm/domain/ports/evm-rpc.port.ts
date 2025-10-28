import type { Block, TransactionResponse } from 'ethers';

export abstract class EvmRpcPort {
  abstract getBlock(height: number): Promise<Block>;
  abstract getTransaction(hash: string): Promise<TransactionResponse>;
}