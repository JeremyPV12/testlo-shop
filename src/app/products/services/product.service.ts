import { inject, Injectable } from '@angular/core';
import { delay, forkJoin, map, Observable, of, switchMap, tap } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Gender, Product, ProductsResponse } from '../interface/product.interface';
import { HttpClient } from '@angular/common/http';
import { User } from '@/auth/interfaces/auth.interface';


interface ProductParams {
  limit   ?: number,
  offset  ?:number,
  gender  ?:string
}

const emptyProduct : Product = {
  id: 'new',
  title: '',
  price: 0,
  description: '',
  slug: '',
  stock: 0,
  sizes: [],
  gender: Gender.Men,
  tags: [],
  images: [],
  user: {} as User
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private http = inject(HttpClient);
  #url = environment.urlBackend;

  private productCache = new Map<string,ProductsResponse>();
  private productDetailCache = new Map<string,Product>();

  getProducts(params : ProductParams):Observable<ProductsResponse>{
    const { limit=12,offset=0,gender=''} = params 

    const key = `${limit}-${offset}-${gender}`;
    if (this.productCache.has(key)) {
      return of(this.productCache.get(key)!)
    }

    return this.http.get<ProductsResponse>(`${this.#url}/products`,{
      params: {
        limit,
        offset,
        gender
      }
    }).pipe(
      tap((res) => this.productCache.set(key,res))
    )
  }

  getProduct(slug : string):Observable<Product>{
    const key = `${slug}`
    if (this.productDetailCache.has(key)) {
      return of(this.productDetailCache.get(key)!)
    }
    return this.http.get<Product>(`${this.#url}/products/${slug}`)
    .pipe(
      delay(1000),
      tap((res) => this.productDetailCache.set(key,res))
    )
  }

  getProductById(id:string):Observable<Product>{
    if(id === 'new'){
      return of(emptyProduct)
    }

    if (this.productDetailCache.has(id)) {
      return of(this.productDetailCache.get(id)!)
    }
    return this.http.get<Product>(`${this.#url}/products/${id}`)
    .pipe(
      delay(1000),
      tap((res) => this.productDetailCache.set(id,res))
    )
  }

  updateProduct(
    idProduct : string, 
    productLike: Partial<Product>,
    imageFileList?:FileList
  ):Observable<Product>{
    const currentImages = productLike.images ?? [];
    return this.uploadImages(imageFileList)
      .pipe(
        map(imageNames => ({
          ...productLike,
          images : [...currentImages,...imageNames]
        })),
        switchMap((updateProduct) => 
          this.http.patch<Product>(`${this.#url}/products/${idProduct}`,updateProduct).pipe(
          tap((product) => this.updateProductCache(product))
        )
      ))
    /* return this.http.patch<Product>(`${this.#url}/products/${idProduct}`,productLike).pipe(
      tap((product) => this.updateProductCache(product))
    )  */ 
  }

  updateProductCache(product:Product){
    const productId = product.id;
    this.productDetailCache.set(productId,product)

    this.productCache.forEach(productResponse => {
      productResponse.products = productResponse.products.map((currentProduct) => {
        return currentProduct.id == productId ? product : currentProduct
      })
    })
  }

  createProduct(
    productLike: Partial<Product>,
    imageFileList?:FileList
  ):Observable<Product>{
    const currentImages = productLike.images ?? [];
    return this.uploadImages(imageFileList).pipe(
      map(imageNames => ({
        ...productLike,
        images : [...currentImages,...imageNames]
      })
      ),
      switchMap(
        (productResponse) =>  this.http.post<Product>(`${this.#url}/products`,productResponse).pipe(
          tap((product) => this.updateProductCache(product))
      ))
    )
  }

  uploadImages(images?:FileList):Observable<string[]>{
    if(!images) return of([]);
    const uploadObservable = Array.from(images)
    .map((imageFile) => 
      this.uploadImage(imageFile)
    )
    return forkJoin(uploadObservable).pipe(
      tap((imageNames) => console.log(imageNames))
    )
  }

  uploadImage(imageFile:File):Observable<string>{
    const formData = new FormData()
    formData.append('file',imageFile)
    return this.http.post<{fileName:string}>(`${this.#url}/files/product`,formData)
      .pipe(map(res =>res.fileName))
  }

}
