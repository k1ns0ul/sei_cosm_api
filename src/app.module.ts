import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CqrsModule } from '@nestjs/cqrs';
import { EvmModule } from './evm/evm.module';
import { CosmosModule } from './cosmos/cosmos.module';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    CqrsModule,
    EvmModule,
    CosmosModule,
  ],
})
export class AppModule {}
