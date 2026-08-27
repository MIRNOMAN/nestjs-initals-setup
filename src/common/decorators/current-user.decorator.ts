import { createParamDecorator, ExecutionContext } from '@nestjs/common';

/**
 * Custom decorator to extract the authenticated user from the request.
 * Optionally pass a property name to pluck a single field.
 *
 * @example
 * ```ts
 * @Get('profile')
 * getProfile(@CurrentUser() user: User) { ... }
 *
 * @Get('id')
 * getId(@CurrentUser('id') userId: string) { ... }
 * ```
 */
export const CurrentUser = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;

    return data ? user?.[data] : user;
  },
);
