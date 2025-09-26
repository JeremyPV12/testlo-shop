import { ProductService } from '@/products/services/product.service';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ProductCarouselComponent } from "@/products/components/product-carousel/product-carousel.component";
import { CardProductComponent } from "@/store-front/components/card-product/card-product.component";
import { map } from 'rxjs';
import { PaginationComponent } from "@/shared/components/pagination/pagination.component";
import { PaginationService } from '@/shared/components/pagination/pagination.service';

@Component({
  selector: 'app-gender-page',
  imports: [CardProductComponent, PaginationComponent],
  templateUrl: './gender-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GenderPageComponent { 

  productService = inject(ProductService);
  route = inject(ActivatedRoute)
  paginationService = inject(PaginationService)

  genderProduct = toSignal(
    this.route.params.pipe(
      map(({gender})=> gender)
    )
  ) 

  productResource = rxResource({
    request: () => ({gender:this.genderProduct(),page:this.paginationService.currentPage()-1}),
    loader: ({request}) => this.productService.getProducts(
      {
        limit : 12,
        gender:request.gender,
        offset:request.page * 12
      })
  })

}
