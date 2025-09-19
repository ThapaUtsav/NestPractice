import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class ValidatePositiveNumberPipe implements PipeTransform {
  transform(value: string) {
    const number = parseInt(value, 10);
    if (isNaN(number)) {
      throw new BadRequestException('Validation Failed:Not a number');
    }
    if (number <= 0) {
      throw new BadRequestException(
        'Validation Failed:Must be a positive number',
      );
    }
    return number;
  }
}

@Injectable()
export class ValidateStringPipe implements PipeTransform {
  transform(value: any) {
    if (typeof value !== 'string' || value.trim() == '') {
      throw new BadRequestException('Validation failed:Not a String');
    }
    return value;
  }
}
