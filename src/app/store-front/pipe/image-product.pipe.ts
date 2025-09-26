import { Product } from '@/products/interface/product.interface';
import { Pipe, type PipeTransform } from '@angular/core';
import { environment } from 'src/environments/environment';

const url = environment.urlBackend

@Pipe({
  name: 'imageProduct',
})
export class ImageProductPipe implements PipeTransform {
  transform(value: null | string | string[]): string {

    if (value === null) {
      return '/assets/image/no-image.jpg'
    }
    
    if (typeof value === 'string' && value.startsWith('blob:') ) {
      return value;
    }

    if (typeof value === 'string') {
        return `${url}/files/product/${value}`
    }

   /*  if (typeof value === 'string' && (value as string ).includes('blob:http://')) {
      return value
    } */

    const image = value.at(0);
    if (!image) {
      return '/assets/image/no-image.jpg'
    }
    return `${url}/files/product/${image}`
  }

}
