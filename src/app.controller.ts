import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Param,
  Post,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { AppService, CatService, ReturnId, SecondSerice } from './app.service';
import {
  ValidatePositiveNumberPipe,
  ValidateStringPipe,
} from './pipes/validate-positive-numbers.pipe';
import { AuthGuard } from './auth/auth.guard';
import { LoggingInterceptor } from './intercept/intercept.interceptor';

// @Controller('app')
// export class AppController {
//   constructor(private readonly appService: AppService) {}

//   @Get()
//   @UseGuards(AuthGuard)
//   getHello(): string {
//     return this.appService.getHello();
//   }
// }
@Controller('app')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @UseGuards(AuthGuard)
  async getHello(): Promise<string> {
    return await this.appService.getHello();
  }
}

@Controller('cat')
export class CatController {
  constructor(private readonly catService: CatService) {}
  @Get()
  // @UseGuards(AuthGuard)
  async getCats(): Promise<string> {
    try {
      const cats = await this.catService.getCats();
      return cats;
    } catch (error) {
      console.log(error);
      throw new HttpException(
        'Failed to get cats ',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}

// @Controller('items')
// export class PipeController {
//   @Get(':id')
//   getItemById(@Param('id', ValidatePositiveNumberPipe) id: number) {
//     return `Item with ID:${id}`;
//   }
// }
@Controller('items')
export class PipeController {
  constructor(private readonly idservice: ReturnId) {}
  @Get(':id')
  async getItemById(@Param('id', ValidatePositiveNumberPipe) id: number) {
    return await this.idservice.getID(id);
  }
}

@Controller('itemname')
export class PipeStringController {
  @Get(':name')
  getItemname(@Param('name', ValidateStringPipe) name: string) {
    return `Item with name:${name}`;
  }
}

@Controller('test')
@UseInterceptors(LoggingInterceptor)
export class LoggingController {
  @Get()
  getHello(): string {
    return 'Hello World!';
  }

  @Get('search')
  searchUser(@Query('name') name: string) {
    return `Searching for name: ${name}`;
  }

  @Get('check/:id')
  checkparam(@Param('id') id: number) {
    return `This is param checking:${id}`;
  }

  @Post('create')
  createUser(@Body() body: { name: string; age: number }) {
    return `Creating user detail:${body.name} age: ${body.age}`;
  }

  @Get('custom')
  @UseInterceptors(LoggingInterceptor)
  getCustom(): string {
    return 'Custom Hello!';
  }
}

@Controller('STS')
export class StsController {
  constructor(private readonly sts: SecondSerice) {}
  @Get('sts')
  async getStslogic(): Promise<string> {
    return await this.sts.createOrder();
  }
}
