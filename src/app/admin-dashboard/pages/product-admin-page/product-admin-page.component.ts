import { ProductService } from '@/products/services/product.service';
import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductDetailsComponent } from './product-details/product-details.component';
import { map } from 'rxjs';

@Component({
  selector: 'app-product-admin-page',
  imports: [ProductDetailsComponent],
  templateUrl: './product-admin-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductAdminPageComponent { 

  productService = inject(ProductService);
  activatedRouter = inject(ActivatedRoute);
  router = inject(Router);

  idProduct = toSignal(
    this.activatedRouter.params.pipe(map(({id}) => id))
  )

  product = rxResource({
    request: (() => ({id:this.idProduct()})),
    loader: (({request}) => this.productService.getProductById(request.id))
  })

  catchError = effect(() =>{
    if(this.product.error()) {
      this.router.navigateByUrl('/admin/products')
    }
  })


}
