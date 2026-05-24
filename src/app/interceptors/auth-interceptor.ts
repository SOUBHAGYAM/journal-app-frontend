import {
  HttpInterceptorFn
} from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (

  req,
  next

) => {

  // SKIP LOGIN & SIGNUP

  if (
    req.url.includes('/public/login') ||
    req.url.includes('/public/signup')
  ) {

    return next(req);
  }

  const token =
    localStorage.getItem('token');

  if (token) {

    const clonedRequest = req.clone({

      setHeaders: {

        Authorization: `Bearer ${token}`
      }
    });

    return next(clonedRequest);
  }

  return next(req);
};