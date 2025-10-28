import { Module, ConsoleLogger } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { ConfigModule } from '@nestjs/config';
import { EvmController } from './entrypoints/evm.controller';
import { queryHandlersProviders, portsProviders } from './evm.providers';

@Module({
  imports: [CqrsModule, ConfigModule],
  controllers: [EvmController],
  providers: [ConsoleLogger, ...queryHandlersProviders, ...portsProviders],
})
export class EvmModule {}
