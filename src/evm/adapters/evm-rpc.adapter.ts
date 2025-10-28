import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JsonRpcProvider, Block, TransactionResponse } from 'ethers';
import { EvmRpcPort } from '../domain/ports/evm-rpc.port';
import {
  BlockNotFoundDomainError,
  TransactionNotFoundDomainError,
  RpcConnectionDomainError,
} from '../domain/errors';

@Injectable()
export class EvmRpcAdapter implements EvmRpcPort {
  private readonly provider: JsonRpcProvider;

  constructor(private readonly configService: ConfigService) {
    const rpcUrl =
      this.configService.get<string>('RPC_SEI') ||
      'https://evm-rpc.sei-apis.com';
    this.provider = new JsonRpcProvider(rpcUrl);
  }

  async getLatestBlock(): Promise<Block> {
    try {
      const block = await this.provider.getBlock('latest');
      if (!block) {
        throw new BlockNotFoundDomainError(0, 'Latest block not available');
      }
      return block;
    } catch (error: any) {
      if (error instanceof BlockNotFoundDomainError) {
        throw error;
      }
      throw new RpcConnectionDomainError(
        error?.error?.message || error?.message || 'Unknown error',
      );
    }
  }

  async getBlock(height: number): Promise<Block> {
    try {
      const block = await this.provider.getBlock(height);
      if (!block) {
        throw new BlockNotFoundDomainError(height);
      }
      return block;
    } catch (error: any) {
      if (error instanceof BlockNotFoundDomainError) {
        throw error;
      }

      const errorMessage = error?.error?.message || error?.message || '';

      if (
        errorMessage.includes('height is not available') ||
        errorMessage.includes('could not find block')
      ) {
        throw new BlockNotFoundDomainError(height, errorMessage);
      }

      throw new RpcConnectionDomainError(errorMessage || 'Unknown error');
    }
  }

  async getTransaction(hash: string): Promise<TransactionResponse> {
    try {
      const tx = await this.provider.getTransaction(hash);
      if (!tx) {
        throw new TransactionNotFoundDomainError(hash);
      }
      return tx;
    } catch (error: any) {
      if (error instanceof TransactionNotFoundDomainError) {
        throw error;
      }

      const errorMessage = error?.error?.message || error?.message || '';

      if (
        errorMessage.includes('not found') ||
        errorMessage.includes('does not exist')
      ) {
        throw new TransactionNotFoundDomainError(hash, errorMessage);
      }

      throw new RpcConnectionDomainError(errorMessage || 'Unknown error');
    }
  }
}
