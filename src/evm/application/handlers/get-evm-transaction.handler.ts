import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { ConsoleLogger } from '@nestjs/common';
import { GetEvmTransactionQuery } from '../queries/get-evm-transaction.query';
import { EvmRpcPort } from '../../domain/ports/evm-rpc.port';
import { EvmTransactionDto } from '../../entrypoints/dto/evm-transaction.dto';

@QueryHandler(GetEvmTransactionQuery)
export class GetEvmTransactionQueryHandler
  implements IQueryHandler<GetEvmTransactionQuery>
{
  constructor(
    private readonly logger: ConsoleLogger,
    private readonly evmRpcPort: EvmRpcPort,
  ) {
    logger.setContext(GetEvmTransactionQueryHandler.name);
  }

  async execute(query: GetEvmTransactionQuery): Promise<EvmTransactionDto> {
    this.logger.log(`fetching sei tx ${query.hash}`);

    const tx = await this.evmRpcPort.getTransaction(query.hash);

    this.logger.log(`Successfully fetched tx ${tx.hash}`);

    return {
      hash: tx.hash,
      to: tx.to,
      from: tx.from,
      value: tx.value.toString(),
      input: tx.data,
      maxFeePerGas: tx.maxFeePerGas?.toString() || null,
      maxPriorityFeePerGas: tx.maxPriorityFeePerGas?.toString() || null,
      gasPrice: tx.gasPrice?.toString() || null,
    };
  }
}
