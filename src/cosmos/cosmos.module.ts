import { Module, ConsoleLogger } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { queryHandlersProviders, portsProviders } from '../cosmos/cosmos.providers';
import { CosmosController } from './entrypoints/cosmos.controller';
@Module({
  imports: [CqrsModule],
  controllers: [CosmosController],
  providers: [ConsoleLogger, ...queryHandlersProviders, ...portsProviders],
})
export class CosmosModule {}
