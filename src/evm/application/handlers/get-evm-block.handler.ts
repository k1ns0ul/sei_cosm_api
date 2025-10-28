import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { ConsoleLogger } from '@nestjs/common';
import { GetEvmBlockQuery } from '../queries/get-evm-block.query';
import { EvmBlockDto } from '../../entrypoints/dto/evm-block.dto';
import { EvmRpcPort } from 'src/evm/domain/ports/evm-rpc.port';

@QueryHandler(GetEvmBlockQuery)
export class GetEvmBlockQueryHandler implements IQueryHandler<GetEvmBlockQuery> {
  constructor(
    private readonly logger: ConsoleLogger,
    private readonly evmRpcPort: EvmRpcPort,
  ) {
    logger.setContext(GetEvmBlockQueryHandler.name);
  }

  async execute(query: GetEvmBlockQuery): Promise<EvmBlockDto> {
    this.logger.log(`fetching Sei block at height ${query.height}`);

    const block = await this.evmRpcPort.getBlock(query.height);

    this.logger.log(
      `fetched: block ${block.hash} height ${query.height}`,
    );

    return {
      height: block.number,
      hash: block.hash!,
      parentHash: block.parentHash,
      gasLimit: block.gasLimit.toString(),
      gasUsed: block.gasUsed.toString(),
      size: block.length,
    };
  }
}
