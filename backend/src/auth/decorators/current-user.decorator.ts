import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const CurrentUser = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;

    // Si pasamos un campo específico como @CurrentUser('email'), devuelve solo ese campo
    if (data && user) {
      return user[data];
    }

    // Si usamos @CurrentUser(), devuelve el objeto completo del usuario
    return user;
  },
);
