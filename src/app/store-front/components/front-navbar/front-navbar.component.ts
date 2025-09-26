import { AuthService } from '@/auth/services/auth.service';
import { AsyncPipe, JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'front-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './front-navbar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FrontNavbarComponent { 

  authService = inject(AuthService);

}
