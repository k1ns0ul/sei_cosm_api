import { DomainError } from '../../../common/domain/domain-error';

export class TransactionNotFoundDomainError extends DomainError {
  constructor(hash: string, details?: string) {
    super(
      details
        ? `tx ${hash} not found: ${details}`
        : `tx ${hash} not found`,
    );
  }
}
