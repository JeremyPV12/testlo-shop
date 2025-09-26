import { ProductService } from '@/products/services/product.service';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { switchMap } from 'rxjs';
import { ProductCarouselComponent } from "@/products/components/product-carousel/product-carousel.component";

@Component({
  selector: 'app-product-page',
  imports: [ProductCarouselComponent],
  templateUrl: './product-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductPageComponent { 

  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);

  productIdSlug = this.route.snapshot.params['idSlug'];

  productResource = rxResource({
    request: () => ({idSlug: this.productIdSlug}),
    loader : ({request}) => this.productService.getProduct(request.idSlug)
  })

  /* public productResponse = toSignal(
    this.route.params.pipe(
      switchMap(({idSlug}) => this.productService.getProduct(idSlug))
    )
  ) */

}
