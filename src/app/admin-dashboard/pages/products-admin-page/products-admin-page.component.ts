import { ChangeDetectionStrategy, Component, inject, linkedSignal, signal } from '@angular/core';
import { ProductListComponent } from "../../components/product-list/product-list.component";
import { rxResource } from '@angular/core/rxjs-interop';
import { ProductService } from '@/products/services/product.service';
import { PaginationComponent } from "@/shared/components/pagination/pagination.component";
import { PaginationService } from '@/shared/components/pagination/pagination.service';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products-admin-page',
  imports: [ProductListComponent, PaginationComponent, FormsModule, RouterLink],
  templateUrl: './products-admin-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsAdminPageComponent { 
  
  productService = inject(ProductService)
  paginateService = inject(PaginationService)

  sizePage = signal<number>(10)

  productResource = rxResource({
    request : (() => ({page : this.paginateService.currentPage()-1 ,size : this.sizePage()})),
    loader: ({request}) => this.productService.getProducts({
      limit : request.size,
      offset : request.page * request.size
    })
  })

}
