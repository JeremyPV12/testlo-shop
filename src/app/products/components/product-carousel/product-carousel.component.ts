import { ImageProductPipe } from '@/store-front/pipe/image-product.pipe';
import { AfterViewInit, Component, computed, effect, ElementRef, input, linkedSignal, OnChanges, SimpleChanges, viewChild, ViewChild } from '@angular/core';
import Swiper from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Navigation, Pagination } from 'swiper/modules'

@Component({
  selector: 'product-carousel',
  imports: [ImageProductPipe],
  templateUrl: './product-carousel.component.html',
  styles:`
    .swipper {
      width : 100%;
      height : 500px
    }
  `
})
export class ProductCarouselComponent implements AfterViewInit , OnChanges{ 

  images = input.required<string[]>()
  /* currentImage = linkedSignal(() => this.images()) */
  swiperDiv = viewChild.required<ElementRef>('swiperDiv')

  swiper : Swiper |undefined = undefined;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['images'].firstChange) {
      return
    }
    if (!this.swiper) return;
    this.swiper.destroy(true,true)

    const paginationEl : HTMLDivElement = this.swiperDiv().nativeElement?.querySelector('.swiper-pagination');
    paginationEl.innerHTML = ''; 
    setTimeout(() => {
      this.swipInit();
    }, 100);

  }

  ngAfterViewInit(): void {
    this.swipInit();
  }

  swipInit(){
    const element = this.swiperDiv().nativeElement;
    if(!element) return;
    this.swiper = new Swiper('.swiper', {
      // Optional parameters
      direction: 'horizontal',
      loop: true,

      modules :[
        Navigation,Pagination
      ],

      // If we need pagination
      pagination: {
        el: '.swiper-pagination',
      },

      // Navigation arrows
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },

      // And if we need scrollbar
      scrollbar: {
        el: '.swiper-scrollbar',
      },
    });
  }

}
