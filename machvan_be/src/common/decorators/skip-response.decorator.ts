import { SetMetadata } from '@nestjs/common';

export const SKIP_RESPONSE = 'machvan:skip-response';
/** Required for binary, SSE and custom responses not represented by a JSON envelope. */
export const SkipResponse = () => SetMetadata(SKIP_RESPONSE, true);
