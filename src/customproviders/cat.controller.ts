import { Controller, Get } from '@nestjs/common';
import { CatsService } from './cat.service';
import { Cat } from 'src/interfaces/cat.interface';

@Controller('catc')
export class CatsController {
  constructor(private catsService: CatsService) {}

  @Get()
  async findAll(): Promise<Cat[]> {
    return this.catsService.findAll();
  }
}
