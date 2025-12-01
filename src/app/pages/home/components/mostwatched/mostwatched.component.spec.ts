import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MostwatchedComponent } from './mostwatched.component';

describe('MostwatchedComponent', () => {
  let component: MostwatchedComponent;
  let fixture: ComponentFixture<MostwatchedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MostwatchedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MostwatchedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
