import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { LanguageService } from '../services/language.service';
import { Injector } from '@angular/core';
/**
 * HTTP Interceptor to add Accept-Language header to all requests
 * This ensures the backend receives the user's language preference
 */
export const languageInterceptor: HttpInterceptorFn = (req, next) => {
const injector = inject(Injector);  // Lazy
  const languageService = injector.get(LanguageService);  
  // Get the Accept-Language header value
  const acceptLanguage = languageService.getAcceptLanguageHeader();
  
  // Clone the request and add the header
  const clonedRequest = req.clone({
    setHeaders: {
      'Accept-Language': acceptLanguage
    }
  });
  
  return next(clonedRequest);
};