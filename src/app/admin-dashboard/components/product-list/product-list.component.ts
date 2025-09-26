import { Product, ProductsResponse } from '@/products/interface/product.interface';
import { ImageProductPipe } from '@/store-front/pipe/image-product.pipe';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'product-list',
  imports: [ImageProductPipe,RouterLink],
  templateUrl: './product-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductListComponent { 

  products = input.required<Product[]>();

}
