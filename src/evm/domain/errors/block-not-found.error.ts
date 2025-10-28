import { DomainError } from '../../../common/domain/domain-error';

export class BlockNotFoundDomainError extends DomainError {
  constructor(height: number, details?: string) {
    super(
      details
        ? `block ${height} not found: ${details}`
        : `block ${height} not found`,
    );
  }
}
