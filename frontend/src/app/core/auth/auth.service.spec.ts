import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';
import { authInterceptor } from './auth.interceptor';

describe('AuthService', () => {
  let auth: AuthService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    auth = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('stores the token returned by login and sends it as a Bearer token to the API', () => {
    auth.login({ username: 'test-user', password: 'test-password' }).subscribe();

    const loginRequest = http.expectOne('/api/auth/login');
    expect(loginRequest.request.method).toBe('POST');
    loginRequest.flush({ accessToken: 'test.jwt.token' });
    expect(auth.authenticated()).toBe(true);

    TestBed.inject(HttpClient).get('/api/dashboard').subscribe();
    const apiRequest = http.expectOne('/api/dashboard');
    expect(apiRequest.request.headers.get('Authorization')).toBe('Bearer test.jwt.token');
    apiRequest.flush({});

    auth.logout();
    expect(auth.authenticated()).toBe(false);
  });

  it('does not send the token to non-API URLs', () => {
    auth.login({ username: 'test-user', password: 'test-password' }).subscribe();
    http.expectOne('/api/auth/login').flush({ accessToken: 'test.jwt.token' });

    TestBed.inject(HttpClient).get('https://example.test/resource').subscribe();
    const externalRequest = http.expectOne('https://example.test/resource');
    expect(externalRequest.request.headers.has('Authorization')).toBe(false);
    externalRequest.flush({});
  });
});
