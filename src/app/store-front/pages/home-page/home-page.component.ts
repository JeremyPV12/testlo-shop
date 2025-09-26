import { ProductsResponse } from '@/products/interface/product.interface';
import { ProductService } from '@/products/services/product.service';
import { CardProductComponent } from '@/store-front/components/card-product/card-product.component';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { rxResource, toSignal } from '@angular/core/rxjs-interop'
import { PaginationComponent } from "@/shared/components/pagination/pagination.component";
import { ActivatedRoute } from '@angular/router';
import { map, tap } from 'rxjs';
import { PaginationService } from '@/shared/components/pagination/pagination.service';

@Component({
  selector: 'app-home-page',
  imports: [CardProductComponent, PaginationComponent],
  templateUrl: './home-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent { 

  private productService = inject(ProductService);
  paginateService = inject(PaginationService)

  public productResource = rxResource({
    request : () => ({page:this.paginateService.currentPage() - 1 }),
    loader: ({request}) => this.productService.getProducts({
      limit:12,
      offset: request.page * 12
    })
  })

}
