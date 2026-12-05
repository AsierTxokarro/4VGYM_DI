import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MonitorsPage } from './monitors-page';

describe('MonitorsPage', () => {
  let component: MonitorsPage;
  let fixture: ComponentFixture<MonitorsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonitorsPage],
    }).compileComponents();

    fixture = TestBed.createComponent(MonitorsPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
