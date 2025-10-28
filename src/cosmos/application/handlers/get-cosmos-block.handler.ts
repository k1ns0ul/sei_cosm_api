import { 
    IQueryHandler, 
    QueryHandler } from '@nestjs/cqrs';
import { ConsoleLogger } from '@nestjs/common';
import { GetCosmosBlockQuery } from '../queries/get-cosmos-block.query';
import { CosmosBlockDto } from '../../entrypoints/dto/cosmos-block.dto';
import { CosmosRpcPort } from 'src/cosmos/domain/cosmos-rpc.port';

@QueryHandler(GetCosmosBlockQuery)
export class GetCosmosBlockQueryHandler
  implements IQueryHandler<GetCosmosBlockQuery>
{
  constructor(
    private readonly logger: ConsoleLogger,
    private readonly cosmosRpcPort: CosmosRpcPort,
  ) {
    logger.setContext(GetCosmosBlockQueryHandler.name);
  }

  async execute(query: GetCosmosBlockQuery): Promise<CosmosBlockDto> {
    this.logger.log(`fetching cosmos block numb ${query.height}`);

    const blockData = await this.cosmosRpcPort.getBlock(query.height);

    this.logger.log(
      `successfully: block ${blockData.hash} height ${query.height}`,
    );

    return blockData;
  }
}
