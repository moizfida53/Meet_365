import { Injectable, Inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { DOCUMENT } from '@angular/common';
import { BehaviorSubject, Observable } from 'rxjs';

export type Language = 'en' | 'ar';

export interface LanguageConfig {
  code: Language;
  name: string;
  nativeName: string;
  direction: 'ltr' | 'rtl';
  flag: string;
  locale: string;
}

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private currentLanguageSubject = new BehaviorSubject<Language>('en');
  public currentLanguage$: Observable<Language> = this.currentLanguageSubject.asObservable();

  private readonly STORAGE_KEY = 'app_lang';
  private bootstrapRtlLink: HTMLLinkElement | null = null;
  
  // Available languages configuration
  public readonly languages: LanguageConfig[] = [
    {
      code: 'en',
      name: 'English',
      nativeName: 'English',
      direction: 'ltr',
      flag: '🇬🇧',
      locale: 'en-US'
    },
    {
      code: 'ar',
      name: 'Arabic',
      nativeName: 'العربية',
      direction: 'rtl',
      flag: '🇸🇦',
      locale: 'ar-EG'
    }
  ];

  constructor(
    private translate: TranslateService,
    @Inject(DOCUMENT) private document: Document
  ) {
setTimeout(() => this.initializeLanguage(), 0);  // Or Promise.resolve().then(() => this.initializeLanguage());    console.log('Initial lang set to:', this.getCurrentLanguage());
console.log('Browser lang:', this.translate.getBrowserLang());
  }

  /**
   * Initialize language on app startup
   */
  private initializeLanguage(): void {
    const storedLang = localStorage.getItem(this.STORAGE_KEY) as Language;
    const browserLang = this.translate.getBrowserLang() as Language;
    const initialLang = storedLang || (browserLang === 'ar' ? 'ar' : 'en');
    
    this.translate.setDefaultLang('en');
    this.translate.addLangs(['en', 'ar']);
    
    this.switchLanguage(initialLang);
  }

  /**
   * Switch application language
   */
  switchLanguage(lang: Language): void {
    // 1. Set the active language for ngx-translate
    this.translate.use(lang).subscribe({
    next: () => { /* success */ },
    error: (err) => {
      console.error('Translation load error:', err);
      this.translate.use('en');  // Fallback
    }
  });

    // 2. Get language configuration
    const config = this.languages.find(l => l.code === lang);
    if (!config) return;

    const dir = config.direction;

    // 3. Update HTML attributes
    this.document.documentElement.setAttribute('lang', lang);
    this.document.documentElement.setAttribute('dir', dir);
    this.document.documentElement.setAttribute('data-bs-theme', dir);
    this.document.documentElement.lang = lang;

    // 4. Update body classes for styling
    this.document.body.classList.remove('rtl', 'ltr', 'lang-en', 'lang-ar');
    this.document.body.classList.add(dir, `lang-${lang}`);

    // 5. Store preference
    localStorage.setItem(this.STORAGE_KEY, lang);

    // 6. Update BehaviorSubject
    this.currentLanguageSubject.next(lang);

    // 7. Update Bootstrap RTL
    this.updateBootstrapRTL(dir);

    // 8. Emit Bootstrap reflow for responsive components
    this.triggerResponsiveReflow();
  }

  /**
   * Get current language
   */
  getCurrentLanguage(): Language {
    return this.currentLanguageSubject.value;
  }

  /**
   * Get current language configuration
   */
  getCurrentLanguageConfig(): LanguageConfig | undefined {
    return this.languages.find(l => l.code === this.getCurrentLanguage());
  }

  /**
   * Check if current language is RTL
   */
  isRTL(): boolean {
    return this.getCurrentLanguageConfig()?.direction === 'rtl';
  }

  /**
   * Get current text direction
   */
  getDirection(): 'ltr' | 'rtl' {
    return this.getCurrentLanguageConfig()?.direction || 'ltr';
  }

  /**
   * Toggle between English and Arabic
   */
  toggleLanguage(): void {
    const currentLang = this.getCurrentLanguage();
    const newLang: Language = currentLang === 'en' ? 'ar' : 'en';
    this.switchLanguage(newLang);
  }

  /**
   * Get translated text (synchronous)
   */
  instant(key: string, params?: any): string {
    return this.translate.instant(key, params);
  }

  /**
   * Get translated text (async)
   */
  get(key: string | string[], params?: any): Observable<string | any> {
    return this.translate.get(key, params);
  }

  /**
   * Update Bootstrap RTL support
   */
  private updateBootstrapRTL(dir: 'ltr' | 'rtl'): void {
    // Remove existing Bootstrap RTL link
    if (this.bootstrapRtlLink) {
      this.bootstrapRtlLink.remove();
      this.bootstrapRtlLink = null;
    }

    // Add Bootstrap RTL if needed
    if (dir === 'rtl') {
      this.bootstrapRtlLink = this.document.createElement('link');
      this.bootstrapRtlLink.id = 'bootstrap-rtl-css';
      this.bootstrapRtlLink.rel = 'stylesheet';
      this.bootstrapRtlLink.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.rtl.min.css';
      this.document.head.appendChild(this.bootstrapRtlLink);
    }
  }

  /**
   * Trigger responsive reflow for Bootstrap grid and components
   * Call this after major layout changes
   */
  private triggerResponsiveReflow(): void {
    // Dispatch a custom event for components to listen
    const event = new CustomEvent('languageChanged', {
      detail: { lang: this.getCurrentLanguage(), dir: this.getDirection() }
    });
    this.document.dispatchEvent(event);

    // Trigger Bootstrap responsive reflow
    window.dispatchEvent(new Event('resize'));
  }

  /**
   * Format date according to current locale
   */
  formatDate(date: Date | string, format: string = 'short'): string {
    const locale = this.getCurrentLanguageConfig()?.locale || 'en-US';
    return new Intl.DateTimeFormat(locale).format(new Date(date));
  }

  /**
   * Format number according to current locale
   */
  formatNumber(num: number): string {
    const locale = this.getCurrentLanguageConfig()?.locale || 'en-US';
    return new Intl.NumberFormat(locale).format(num);
  }

  /**
   * Format currency according to current locale
   */
  formatCurrency(num: number, currency: string = 'USD'): string {
    const locale = this.getCurrentLanguageConfig()?.locale || 'en-US';
    return new Intl.NumberFormat(locale, { 
      style: 'currency', 
      currency 
    }).format(num);
  }

  /**
   * Get Accept-Language header for HTTP requests
   */
  getAcceptLanguageHeader(): string {
    return this.getCurrentLanguageConfig()?.locale || 'en-US';
  }

  /**
   * Get locale for Angular pipes (date, currency, etc)
   */
  getLocale(): string {
    return this.getCurrentLanguageConfig()?.locale || 'en-US';
  }
}