import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgendaItems } from './agenda-items';

describe('AgendaItems', () => {
  let component: AgendaItems;
  let fixture: ComponentFixture<AgendaItems>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgendaItems]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgendaItems);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
