import { Product } from '@/products/interface/product.interface';
import { ImageProductPipe } from '@/store-front/pipe/image-product.pipe';
import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'card-product',
  imports: [RouterLink,ImageProductPipe,NgOptimizedImage],
  templateUrl: './card-product.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  
})
export class CardProductComponent { 

  public product = input.required<Product>();

}
