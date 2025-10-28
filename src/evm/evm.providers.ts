import { GetEvmBlockQueryHandler } from './application/handlers/get-evm-block.handler';
import { GetEvmTransactionQueryHandler } from './application/handlers/get-evm-transaction.handler';
import { EvmRpcPort } from './domain/ports/evm-rpc.port';
import { EvmRpcAdapter } from './adapters/evm-rpc.adapter';

export const queryHandlersProviders = [
  GetEvmBlockQueryHandler,
  GetEvmTransactionQueryHandler,
];

export const portsProviders = [
  {
    provide: EvmRpcPort,
    useClass: EvmRpcAdapter,
  },
];
