import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StoreBioComponent } from './store-bio.component';

describe('StoreBioComponent', () => {
  let component: StoreBioComponent;
  let fixture: ComponentFixture<StoreBioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StoreBioComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StoreBioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
