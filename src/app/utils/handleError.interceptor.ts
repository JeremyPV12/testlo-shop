import { HttpResponse, type HttpErrorResponse, type HttpInterceptorFn } from '@angular/common/http';

import { toast } from 'ngx-sonner';
import { catchError, tap, throwError } from 'rxjs';

export const handleErrorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    tap((event) => {
      // Detectar solo respuestas exitosas
      if (event instanceof HttpResponse) {
        // Si es un PUT en products, mostrar toast
        if (req.method === 'PATCH' && req.url.includes('/products/')) {
          toast.success('Producto actualizado correctamente');
        }
        // Si quieres para POST también
        if (req.method === 'POST' && req.url.includes('/products')) {
          toast.success('Producto creado correctamente');
        }
      }
    }),
    catchError((error:HttpErrorResponse) => {
      if (error.status === 400) {
        toast.error('Ocurrio un error, intentelo nuevamente')
      }else if (error.status === 500){
        toast.error('Error del sistema')
      }
      return throwError(() => error.message)
    })
  );
};
