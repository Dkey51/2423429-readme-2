import { Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';

import { NotificationService } from './notification.service';

@ApiTags('notify')
@Controller('notify')
export class NotifyController {
  constructor(
    private readonly notificationService: NotificationService,
  ) {}

  @ApiResponse({ status: HttpStatus.OK, description: 'Scheduled notifications sent.' })
  @HttpCode(HttpStatus.OK)
  @Post('send')
  public async send() {
    const sentCount = await this.notificationService.sendNewsletter();
    return { sentCount };
  }
}
