import { computed, inject, Injectable, signal } from '@angular/core';
import { Roles, User } from '../interfaces/auth.interface';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { AuthResponse } from '../interfaces/auth-response.interface';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';

type AuthStatus = 'checking'|'authenticated'|'not-authenticated';
const baseUrl = environment.urlBackend;

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private _authStatus = signal<AuthStatus>('checking');
  private _user = signal<User|null>(null);
  private _token = signal<string|null>(localStorage.getItem('token'))
  private http = inject(HttpClient);

  checkStatusResource = rxResource({
    loader : () => this.checkStatus()
  })

  authStatus = computed<AuthStatus>(()=>{
    if (this._authStatus() === 'checking') return 'checking';
    if (this._user()) return 'authenticated'
    return 'not-authenticated'
  })

  user = computed(() => this._user())
  token = computed(() => this._token())
  roles = computed(() => this.user()?.roles.includes('admin') ?? false )

  login(email:string,password:string):Observable<boolean>{
    return this.http.post<AuthResponse>(`${baseUrl}/auth/login`,{email,password}).pipe(
      map(resp =>this.handleAuthSuccess(resp)),
      catchError( () => this.handleAuthError())
    )
  }

  checkStatus():Observable<boolean>{
    const token = localStorage.getItem('token');
    if (!token) {
      this.logOut();
      return of(false);
    }
    return this.http.get<AuthResponse>(`${baseUrl}/auth/check-status`
    ).pipe(
      map(resp => this.handleAuthSuccess(resp)),
      catchError( () => this.handleAuthError())
    )
  }

  register(email:string,password:string,fullName:string):Observable<boolean>{
    return this.http.post(`${baseUrl}/auth/register`,{
      email,password,fullName
    }).pipe(
      map(() =>true),
      catchError(() => of(false))
    )
  }


  logOut(){
    this._authStatus.set('not-authenticated')
    this._user.set(null)
    this._token.set(null)
    localStorage.removeItem('token')
  }

  private handleAuthSuccess(resp : AuthResponse){
    this._authStatus.set('authenticated'),
    this._user.set(resp.user),
    this._token.set(resp.token)
    localStorage.setItem('token',resp.token)
    return true;
  }

  private handleAuthError(){
    this.logOut();
    return of(false)
  }

}
