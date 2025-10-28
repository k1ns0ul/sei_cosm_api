import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { StargateClient, defaultRegistryTypes } from '@cosmjs/stargate';
import { decodeTxRaw, Registry } from '@cosmjs/proto-signing';
import { Tendermint34Client } from '@cosmjs/tendermint-rpc';
import { toHex } from '@cosmjs/encoding';
import { CosmosRpcPort } from 'src/cosmos/domain/cosmos-rpc.port';
import { CosmosBlockDto } from '../entrypoints/dto/cosmos-block.dto';
import { CosmosTransactionDto } from '../entrypoints/dto/cosmos-transaction.dto';
import {
  BlockNotFoundDomainError,
  TransactionNotFoundDomainError,
  RpcConnectionDomainError,
} from '../domain/errors';

@Injectable()
export class CosmosRpcAdapter implements CosmosRpcPort {
  private tmClient: Tendermint34Client | null = null;
  private stargateClient: StargateClient | null = null;
  private readonly registry: Registry;
  private readonly rpcUrl: string;

  constructor(private readonly configService: ConfigService) {
    this.rpcUrl =
      this.configService.get<string>('GRPC_COSMOS') ||
      'https://cosmos-grpc.publicnode.com:443';
    this.registry = new Registry(defaultRegistryTypes);
  }

  private async ensureConnection() {
    try {
      if (!this.tmClient) {
        this.tmClient = await Tendermint34Client.connect(this.rpcUrl);
      }
      if (!this.stargateClient) {
        this.stargateClient = await StargateClient.connect(this.rpcUrl);
      }
    } catch (error: any) {
      throw new RpcConnectionDomainError(
        error?.message || 'Failed to connect to Cosmos RPC',
      );
    }
  }

  async getBlock(height: number): Promise<CosmosBlockDto> {
    try {
      await this.ensureConnection();

      const tmBlock = await this.tmClient!.block(height);
      const cosmosBlock = await this.stargateClient!.getBlock(height);

      return {
        height: cosmosBlock.header.height,
        time: cosmosBlock.header.time,
        hash: cosmosBlock.id,
        proposedAddress: toHex(tmBlock.block.header.proposerAddress),
      };
    } catch (error: any) {
      if (
        error instanceof BlockNotFoundDomainError ||
        error instanceof RpcConnectionDomainError
      ) {
        throw error;
      }

      const errorMessage = error?.message || '';

      if (
        errorMessage.includes('not found') ||
        errorMessage.includes('does not exist') ||
        (errorMessage.includes('height') && errorMessage.includes('available'))
      ) {
        throw new BlockNotFoundDomainError(height, errorMessage);
      }

      throw new RpcConnectionDomainError(errorMessage || 'Unknown error');
    }
  }

  async getTransaction(hash: string): Promise<CosmosTransactionDto> {
    try {
      await this.ensureConnection();

      const cosmosTx = await this.stargateClient!.getTx(hash);
      if (!cosmosTx) {
        throw new TransactionNotFoundDomainError(hash);
      }

      const decodedTx = decodeTxRaw(cosmosTx.tx);
      const txBlock = await this.stargateClient!.getBlock(cosmosTx.height);

      let sender: string | null = null;
      if (decodedTx.body.messages.length > 0) {
        const firstMsg = decodedTx.body.messages[0];
        const decoded = this.registry.decode(firstMsg);
        sender =
          decoded.fromAddress ||
          decoded.delegatorAddress ||
          decoded.sender ||
          decoded.depositor ||
          decoded.voter ||
          null;
      }

      const feeAmount = decodedTx.authInfo.fee?.amount || [];
      const feeFormatted =
        feeAmount.map((coin) => `${coin.amount} ${coin.denom}`).join(', ') ||
        '0';

      return {
        hash: cosmosTx.hash,
        height: cosmosTx.height,
        time: txBlock.header.time,
        gasUsed: cosmosTx.gasUsed.toString(),
        gasWanted: cosmosTx.gasWanted.toString(),
        fee: feeFormatted,
        sender: sender,
      };
    } catch (error: any) {
      if (
        error instanceof TransactionNotFoundDomainError ||
        error instanceof RpcConnectionDomainError
      ) {
        throw error;
      }

      const errorMessage = error?.message || '';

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
