import { ProductsResponse } from '@/products/interface/product.interface';
import { ChangeDetectionStrategy, Component, computed, input, linkedSignal, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-pagination',
  imports: [RouterLink],
  templateUrl: './pagination.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginationComponent { 
  
  currentPage = input<number>(1)
  pages = input<number>(0)
  activatePage = linkedSignal(this.currentPage)

  getPagesList = computed(() => {
    return Array.from({length: this.pages()}, (_,i) => i+1 )
  })


}
