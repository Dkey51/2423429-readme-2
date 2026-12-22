# shared-config-account

Конфигурация сервиса пользователей:

- `jwtConfig` — параметры JWT (секреты и время жизни access/refresh токенов
  из переменных окружения);
- `getJwtOptions`, `getJwtAsyncOptions` — настройки `JwtModule` для подписания
  access-токенов.
