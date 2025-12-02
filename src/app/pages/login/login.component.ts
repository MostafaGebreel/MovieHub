import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../Service/auth-service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  loginform = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6),
    ]),
  });
  _authService = inject(AuthService);
  _router = inject(Router);
  iscalling = false;
  errormsg = '';
  submit() {
    if (this.loginform.invalid) {
      this.loginform.markAllAsTouched();
    } else {
      if (this.iscalling == false) {
        this.iscalling = true;
        this._authService.login(this.loginform.value).subscribe({
          next: (res) => {
            this._authService.saveToken(res.token);
            this._router.navigate(['/home']);
          },
          error: (err) => {
            this.errormsg = err.error.message;
            console.log(this.errormsg);
            this.iscalling = false;
          },
        });
      }
    }
  }
}
