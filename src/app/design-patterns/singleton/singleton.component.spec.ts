import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SingletonComponent } from './singleton.component';

describe('SingletonComponent', () => {
  let component: SingletonComponent;
  let fixture: ComponentFixture<SingletonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SingletonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SingletonComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
