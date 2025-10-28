import { Controller, Get, Param, HttpStatus } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { GetEvmBlockQuery } from '../application/queries/get-evm-block.query';
import { GetEvmTransactionQuery } from '../application/queries/get-evm-transaction.query';
import { EvmBlockDto } from './dto/evm-block.dto';
import { EvmTransactionDto } from './dto/evm-transaction.dto';
import { EvmBlockParamsDto } from './dto/evm-block-params.dto';
import { EvmTransactionParamsDto } from './dto/evm-transaction-params.dto';

@ApiTags('evm')
@Controller('evm')
export class EvmController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get('block/:height')
  @ApiOperation({ summary: 'get sei block by height' })
  @ApiParam({ 
    name: 'height', 
    description: 'block height', 
    example: 175579871,
    type: Number,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'block info retrieved successfully',
    type: EvmBlockDto,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'invalid block height format',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'block not found',
  })
  async getBlock(@Param() params: EvmBlockParamsDto): Promise<EvmBlockDto> {
    const result = await this.queryBus.execute(
      new GetEvmBlockQuery(params.height),
    );
    return result;
  }

  @Get('transactions/:hash')
  @ApiOperation({ summary: 'get sei tx by hash' })
  @ApiParam({
    name: 'hash',
    description: 'tx hash',
    example: '0x77d8a0f110018246c77a6c500ce06c18ce583407a4b4f89a592260b9350240fb',
    type: String,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'tx info retrieved successfully',
    type: EvmTransactionDto,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'invalid tc hash format',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'tx not found',
  })
  async getTransaction(
    @Param() params: EvmTransactionParamsDto,
  ): Promise<EvmTransactionDto> {
    const result = await this.queryBus.execute(
      new GetEvmTransactionQuery(params.hash),
    );
    return result;
  }
}
