import { AuthService } from '@/auth/services/auth.service';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register-page',
  imports: [ReactiveFormsModule],
  templateUrl: './register-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterPageComponent { 

  fb = inject(FormBuilder);
  authService = inject(AuthService);
  router = inject(Router)
  
  hasError = signal<boolean>(false);


  registerForm = this.fb.group({
    email     : ['',[Validators.required,Validators.email]],
    fullName  : ['',[Validators.required,Validators.minLength(3)]],
    password  : ['',[Validators.required,Validators.minLength(3)]],
  })


  onSubmit():void{
    if (this.registerForm.invalid) {
      this.hasError.set(true)
      setTimeout(() => {
        this.hasError.set(false)
      }, 3000);
      return;
    }

    const {email='',password='',fullName=''} = this.registerForm.value
    this.authService.register(email!,password!,fullName!).subscribe((data)=>{
      console.log(data,'estado')
      if (data) {
        this.router.navigateByUrl('/auth/login')
        return
      }else{
        this.registerForm.reset();
          this.hasError.set(true)
        setTimeout(() => {
          this.hasError.set(false)
        }, 3000);
      }
    })
  }

}
