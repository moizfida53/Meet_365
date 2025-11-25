import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService, Language, LanguageConfig } from '../services/language.service';

@Component({
  selector: 'app-language-switcher',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="language-switcher">
      <!-- Dropdown Style -->
      <div class="dropdown">
        <button class="btn btn-light dropdown-toggle d-flex align-items-center gap-2" 
                type="button" 
                id="languageDropdown" 
                data-bs-toggle="dropdown" 
                aria-expanded="false">
          <span class=" d-sm-inline">{{ currentLanguage.code }}</span>
        </button>
        <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="languageDropdown">
          <li *ngFor="let lang of languages">
            <button class="dropdown-item text-black d-flex align-items-center gap-2" 
                    [class.active]="lang.code === currentLanguage.code"
                    (click)="switchLanguage(lang.code)">
              <!-- <span class="flag">{{ lang.flag }}</span> -->
              <span>{{ lang.nativeName }}</span>
              <i *ngIf="lang.code === currentLanguage.code" 
                 class="bi bi-check-lg ms-auto text-success"></i>
            </button>
          </li>
        </ul>
      </div>
    </div>
  `,
  styles: [`
    .language-switcher {
      position: relative;
      
      .flag {
        font-size: 1.25rem;
        line-height: 1;
      }
      
      .btn {
        border-radius: 8px;
        font-size: 14px;
        font-weight: 500;
        transition: all 0.2s ease;
        border:2px solid black;
        &:hover {
          background-color: #f7f7f8;
        }
      }
      
      .dropdown-menu {
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        border: 1px solid #dadadd;
        padding: 0.5rem;
        min-width: 160px;
        
        .dropdown-item {
          border-radius: 6px;
          padding: 0.5rem 0.75rem;
          font-size: 14px;
          transition: all 0.2s ease;
          cursor: pointer;
          
          &:hover {
            background-color: #f7f7f8;
          }
          
          &.active {
            background-color: #e8f5e9;
            font-weight: 600;
          }
        }
      }
    }
    
    @media (min-width: 1000px) {
      .btn {
        margin: 0 2rem;
      }
    }
  `]
})
export class LanguageSwitcherComponent {
  languages: LanguageConfig[] = [];
  currentLanguage: LanguageConfig;

  constructor(private languageService: LanguageService) {
    this.languages = this.languageService.languages;
    this.currentLanguage = this.languageService.getCurrentLanguageConfig()!;
    
    // Subscribe to language changes
    this.languageService.currentLanguage$.subscribe(() => {
      this.currentLanguage = this.languageService.getCurrentLanguageConfig()!;
    });
  }

  switchLanguage(lang: Language): void {
    this.languageService.switchLanguage(lang);
  }
}