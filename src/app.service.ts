import { Injectable } from '@nestjs/common';

// @Injectable()
// export class AppService {
//   getHello(): string {
//     return 'Hello World!';
//   }
// }

//async function
@Injectable()
export class AppService {
  async getHello(): Promise<string> {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return 'Hello From async world';
  }
}

@Injectable()
export class CatService {
  async getCats(): Promise<string> {
    return Promise.resolve('This returns cat');
  }
}

//service to service connection
@Injectable()
export class FirstService {
  async getHello(): Promise<string> {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return 'From the first Injectable where it shows';
  }
}

@Injectable()
export class SecondSerice {
  constructor(private firstService: FirstService) {}
  async createOrder() {
    const first = await this.firstService.getHello();
    return `${first} connection to second injectable`;
  }
}

@Injectable()
export class ReturnId {
  async getID(id: number): Promise<string> {
    if (id < 0) {
      throw new Error('Should be either positive');
    } else if (id == 0) {
      throw new Error('Should be above 0 ');
    }
    return Promise.resolve(`This returns item called of ${id}`);
  }
}
