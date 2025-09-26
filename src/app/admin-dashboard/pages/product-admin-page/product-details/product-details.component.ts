import { Product } from '@/products/interface/product.interface';
import { ChangeDetectionStrategy, Component, computed, inject, input, linkedSignal, OnInit, signal } from '@angular/core';
import { ProductCarouselComponent } from "@/products/components/product-carousel/product-carousel.component";
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from 'src/app/utils/form-utils';
import { FormErrorLabelComponent } from '@/admin-dashboard/components/form-error-label/form-error-label.component';
import { ProductService } from '@/products/services/product.service';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'product-details',
  imports: [ProductCarouselComponent,ReactiveFormsModule,FormErrorLabelComponent],
  templateUrl: './product-details.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductDetailsComponent implements OnInit {

  product = input.required<Product>();

  fb = inject(FormBuilder);
  productService = inject(ProductService);
  router = inject(Router)
  
  imageFileList : FileList | undefined = undefined;
  tempImages = signal<string[]>([])

  /* listImage = linkedSignal(() => this.product().images) */
  imageToCarousel = computed(() => {
    const currentImages = [...this.product().images,...this.tempImages()];
    return currentImages;
  })

  productForm = this.fb.group({
    title       : ['',[Validators.required]],
    description : ['',[Validators.required]],
    slug        : ['',[Validators.required,Validators.pattern(FormUtils.slugPattern)]],
    price       : [0,[Validators.required,Validators.min(0)]],
    stock       : [0,[Validators.required,Validators.min(0)]],
    sizes       : [['']],
    images       : [[]],
    tags        : [''],
    gender      : ['men',[Validators.required,Validators.pattern(/men|women|kid|unisex/)]]
    
  })

  sizes = ['XS','S','M','L','XL','XXL']

  ngOnInit(): void {
    /* this.productForm.reset(this.product()) */
    this.setFormValue(this.product())
  }

  setFormValue(formLike : Partial<Product>){
    this.productForm.patchValue(formLike as any);
    this.productForm.patchValue({tags: formLike.tags?.join(',')})
  }

  onChangeClicked(size : string){
    const bySizes = this.productForm.value.sizes ?? [];
    if (bySizes.includes(size)) {
      bySizes.splice(bySizes.indexOf(size),1)
    }else{
      bySizes.push(size)
    }
    this.productForm.patchValue({sizes:bySizes})
  }

  async onSubmit(){
    const isValid = this.productForm.valid
    this.productForm.markAllAsTouched();
    if (!isValid) return;
    const formValue = this.productForm.value;

    const productLike : Partial<Product> = {
      ...(formValue as any),
      tags : formValue.tags?.toLocaleLowerCase()
        .split(',')
        .map((tag) => tag.trim() ?? [])
    }

    if (this.product().id === 'new') {
      /* this.productService.createProduct(productLike).subscribe(response =>{
        console.log('creado correctamente')
        this.router.navigateByUrl(`/admin/product/${response.id}`)
        }) */
       const product = await firstValueFrom(
         this.productService.createProduct(productLike,this.imageFileList)
        );
        this.router.navigateByUrl(`/admin/product/${product.id}`)
    }else{
      /* const {images,...newData} = productLike */
      this.productService.updateProduct(this.product().id, productLike,this.imageFileList).subscribe(
        response => {
          console.log('actualizado correctamente')
        }
      )
    }
  }

  onFileChange(event:Event){
    const fileList = (event.target as HTMLInputElement).files;
    this.imageFileList = fileList ?? undefined;

    const imageUrls = Array.from(fileList ?? []).map((file)=>
      URL.createObjectURL(file)
    );
    this.tempImages.set(imageUrls);
    /* this.listImage.set(this.product().images.concat(imageUrls));   */
  }

 }
