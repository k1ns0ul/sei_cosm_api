import { DomainError } from '../../../common/domain/domain-error';

export class RpcConnectionDomainError extends DomainError {
  constructor(details: string) {
    super(`RPC connection failed: ${details}`);
  }
}
