import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { User } from 'src/web/entities/user.entity';
import { AuthService } from 'src/web/services/auth.service/auth.service';
import { CacheService } from 'src/web/services/cache.service/cache.service';

@Component({
  selector: 'prx-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  signInForm: FormGroup;
  isSubmitted: boolean = false;
  isLoading: boolean = false;

  get f(): any {
    return this.signInForm.controls;
  }

  constructor(private authService: AuthService, private formBuilder: FormBuilder, private cacheService: CacheService, private router: Router) {
    this.signInForm = this.formBuilder.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]]
    });
  }

  ngOnInit(): void { }

  onSubmit($event: Event): void {
    this.isSubmitted = true;
    if (!this.signInForm.valid) return;
    this.isLoading = true;
    this.authService.signin(this.f.username.value, this.f.password.value).subscribe(data => {
      this.isLoading = false;
      this.cacheService.setAccessToken(data.token);
      this.cacheService.setUserProfile(data as any);
      this.router.navigate(['/']);
    }, error => {
      this.isLoading = false;
      error = error.error;
      switch (error.statusCode) {
        case 403:
          this.signInForm.controls['password'].setErrors({ invalid: true })
          break;
        case 404:
          this.signInForm.controls['username'].setErrors({ notFound: true })
          break;
        default:
          alert('An error occurred');
          break;
      }
      console.error(error);
    })
  }

}
