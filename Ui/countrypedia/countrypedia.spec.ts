import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Countrypedia } from './countrypedia';

describe('Countrypedia', () => {
  let component: Countrypedia;
  let fixture: ComponentFixture<Countrypedia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Countrypedia]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Countrypedia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
