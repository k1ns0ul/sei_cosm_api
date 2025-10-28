import { 
    IQueryHandler, 
    QueryHandler } from '@nestjs/cqrs';
import { ConsoleLogger } from '@nestjs/common';
import { GetCosmosTransactionQuery } from '../queries/get-cosmos-transaction.query';
import { CosmosRpcPort } from 'src/cosmos/domain/cosmos-rpc.port';
import { CosmosTransactionDto } from '../../entrypoints/dto/cosmos-transaction.dto';

@QueryHandler(GetCosmosTransactionQuery)
export class GetCosmosTransactionQueryHandler
  implements IQueryHandler<GetCosmosTransactionQuery>
{
  constructor(
    private readonly logger: ConsoleLogger,
    private readonly cosmosRpcPort: CosmosRpcPort,
  ) {
    logger.setContext(GetCosmosTransactionQueryHandler.name);
  }

  async execute(
    query: GetCosmosTransactionQuery,
  ): Promise<CosmosTransactionDto> {
    this.logger.log(`fetching cosmos tx ${query.hash}`);

    const txData = await this.cosmosRpcPort.getTransaction(query.hash);

    this.logger.log(`successfully fetched txx: ${txData.hash}`);

    return txData;
  }
}
