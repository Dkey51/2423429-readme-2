import {
  BadRequestException, Body, Controller, Get, HttpCode, HttpStatus,
  Param, Post, Req, UploadedFile, UseGuards, UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiResponse, ApiTags } from '@nestjs/swagger';
import { MongoIdValidationPipe } from '@project/shared/core';
import { TokenPayload } from '@project/shared/app/types';
import { AuthenticationService } from './authentication.service';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { fillDto } from '@project/shared/helpers';
import { UserRdo } from './rdo/user.rdo';
import { LoggedUserRdo } from './rdo/logged-user.rdo';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { NotifyService } from '../notify/notify.service';
import { AUTH_AVATAR_NOT_VALID } from './authentication.constant';

interface RequestWithUser {
  user?: TokenPayload;
}

@ApiTags('authentication')
@Controller('auth')
export class AuthenticationController {
  constructor(
    private readonly authService: AuthenticationService,
    private readonly notifyService: NotifyService,
  ) {}

  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'The new user has been successfully created.'
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        email: { type: 'string', example: 'user@user.ru' },
        firstname: { type: 'string', example: 'Keks' },
        lastname: { type: 'string', example: 'Ivanov' },
        password: { type: 'string', example: '123456' },
        avatar: { type: 'string', format: 'binary', nullable: true },
      },
    },
  })
  @UseInterceptors(FileInterceptor('avatar', {
    limits: { fileSize: 500 * 1024 },
    fileFilter: (_req, file, callback) => {
      if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png') {
        callback(null, true);
        return;
      }
      callback(new BadRequestException(AUTH_AVATAR_NOT_VALID), false);
    },
  }))
  @Post('register')
  public async create(@Body() dto: CreateUserDto, @UploadedFile() avatar?: Express.Multer.File) {
    const avatarPath = avatar ? await this.authService.saveAvatar(avatar) : undefined;
    const newUser = await this.authService.register(dto, avatarPath);
    const { email, firstname, lastname } = newUser;
    await this.notifyService.registerSubscriber({ email, firstname, lastname });
    return fillDto(UserRdo, newUser.toPOJO());
  }

  @ApiResponse({
    type: LoggedUserRdo,
    status: HttpStatus.OK,
    description: 'User has been successfully logged.'
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Password or Login is wrong.',
  })
  @Post('login')
  public async login(@Body() dto: LoginUserDto) {
    const verifiedUser = await this.authService.verifyUser(dto);
    const userToken = await this.authService.createUserToken(verifiedUser);
    return fillDto(LoggedUserRdo, { ...verifiedUser.toPOJO(), ...userToken });
  }

  @ApiBearerAuth()
  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Password has been successfully changed.',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Current password is wrong.',
  })
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @Post('password')
  public async changePassword(
    @Body() dto: ChangePasswordDto,
    @Req() { user }: RequestWithUser,
  ): Promise<void> {
    const existUser = await this.authService.getUser(user.sub);
    await this.authService.changePassword(existUser, dto);
  }

  @ApiBearerAuth()
  @ApiResponse({
    type: UserRdo,
    status: HttpStatus.OK,
    description: 'User found'
  })
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  public async show(@Param('id', MongoIdValidationPipe) id: string) {
    const existUser = await this.authService.getUser(id);
    return fillDto(UserRdo, existUser.toPOJO());
  }
}
