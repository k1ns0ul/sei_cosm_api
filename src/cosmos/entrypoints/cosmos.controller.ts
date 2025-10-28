import { Controller, Get, Param, HttpStatus } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { GetCosmosBlockQuery } from '../application/queries/get-cosmos-block.query';
import { GetCosmosTransactionQuery } from '../application/queries/get-cosmos-transaction.query';
import { CosmosBlockDto } from './dto/cosmos-block.dto';
import { CosmosTransactionDto } from './dto/cosmos-transaction.dto';
import { CosmosBlockParamsDto } from './dto/cosmos-block-params.dto';
import { CosmosTransactionParamsDto } from './dto/cosmos-transaction-params.dto';

@ApiTags('cosmos')
@Controller('cosmos')
export class CosmosController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get('block/:height')
  @ApiOperation({ summary: 'get cosmos block by height' })
  @ApiParam({ 
    name: 'height', 
    description: 'block height', 
    example: 28157640,
    type: Number,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'block inf retrieved successfully',
    type: CosmosBlockDto,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'invalid block height format',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'block not found',
  })
  async getBlock(@Param() params: CosmosBlockParamsDto): Promise<CosmosBlockDto> {
    const result = await this.queryBus.execute(
      new GetCosmosBlockQuery(params.height),
    );
    return result;
  }

  @Get('transactions/:hash')
  @ApiOperation({ summary: 'get cosmos tx data' })
  @ApiParam({ 
    name: 'hash', 
    description: 'tx hash', 
    example: 'FDD653017F10E206651585FE2F07C808397D64C3A09A803950CF20FA476FE8B0',
    type: String,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'tx info retrieved successfully',
    type: CosmosTransactionDto,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'invalid tx hash format',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'tx not found',
  })
  async getTransaction(
    @Param() params: CosmosTransactionParamsDto,
  ): Promise<CosmosTransactionDto> {
    const result = await this.queryBus.execute(
      new GetCosmosTransactionQuery(params.hash),
    );
    return result;
  }
}
