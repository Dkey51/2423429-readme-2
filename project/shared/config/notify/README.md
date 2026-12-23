# shared-config-notify

Конфигурация сервиса уведомлений (`apps/notify`):

- `notifyConfig` — параметры сервиса: порт, подключения к MongoDB,
  RabbitMQ и почтовому серверу (из переменных окружения);
- `NotifyConfigModule` — глобальный модуль конфигурации с загрузкой
  `apps/notify/.env`;
- `getMongooseOptions` — настройки подключения к MongoDB.
