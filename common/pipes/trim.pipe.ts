import { ArgumentMetadata, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class TrimPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    if (typeof value === 'string') {
      return value.trim();
    }

    if (typeof value !== 'object' || value === null) {
      return value;
    }

    return Object.keys(value).reduce((trimmed, key) => {
      const item = value[key];
      trimmed[key] = typeof item === 'string' ? item.trim() : item;
      return trimmed;
    }, {} as Record<string, any>);
  }
}
