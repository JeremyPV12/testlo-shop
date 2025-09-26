import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import {FormBuilder, ReactiveFormsModule, Validators} from'@angular/forms'
import { AuthService } from '@/auth/services/auth.service';

@Component({
  selector: 'app-login-page',
  imports: [RouterLink,ReactiveFormsModule],
  templateUrl: './login-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPageComponent { 

  fb = inject(FormBuilder);
  authService = inject(AuthService);
  router = inject(Router)

  hasError = signal(false);
  isPosting = signal(false);

  loginForm = this.fb.group({
    email : ['',[Validators.required,Validators.email]],
    password : ['',[Validators.required,Validators.minLength(6)]],
  })


  onSubmit():void{
    if (this.loginForm.invalid) {
      this.hasError.set(true);
      setTimeout(() => {
        this.hasError.set(false)
      }, 3000);
      return;
    }
    const {email='',password=''} = this.loginForm.value
    this.authService.login(email!,password!).subscribe({
      next: (res) => {
        if (res) {
          this.router.navigateByUrl('/')
          return;
        }else{
          this.loginForm.reset();
          this.hasError.set(true);
          setTimeout(() => {
            this.hasError.set(false)
          }, 3000);
        }
      }
    })
  }

}
