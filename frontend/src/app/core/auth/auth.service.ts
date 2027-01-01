import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { LoginCredentials, LoginResponse } from '../../shared/models/auth.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly accessToken = signal<string | null>(null);

  readonly authenticated = computed(() => this.accessToken() !== null);

  login(credentials: LoginCredentials): Observable<void> {
    return this.http.post<LoginResponse>('/api/auth/login', credentials).pipe(
      map((response) => {
        if (typeof response.accessToken !== 'string' || response.accessToken.length === 0) {
          throw new Error('Login response does not contain an access token.');
        }

        return response.accessToken;
      }),
      tap((token) => this.accessToken.set(token)),
      map(() => undefined),
    );
  }

  getAccessToken(): string | null {
    return this.accessToken();
  }

  logout(): void {
    this.accessToken.set(null);
  }
}
