import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddedDocuments } from './added-documents';

describe('AddedDocuments', () => {
  let component: AddedDocuments;
  let fixture: ComponentFixture<AddedDocuments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddedDocuments]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddedDocuments);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
