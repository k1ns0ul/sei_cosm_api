import { GetCosmosBlockQueryHandler } from './application/handlers/get-cosmos-block.handler';
import { GetCosmosTransactionQueryHandler } from './application/handlers/get-cosmos-transaction.handler';
import { CosmosRpcAdapter } from './adapters/cosmos-rpc.adapter';
import { CosmosRpcPort } from './domain/cosmos-rpc.port';
export const queryHandlersProviders = [
  GetCosmosBlockQueryHandler,
  GetCosmosTransactionQueryHandler,
];
export const portsProviders = [
  {
    provide: CosmosRpcPort,
    useClass: CosmosRpcAdapter,
  },
];
