import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecipeReccomend } from './recipe-reccomend';

describe('RecipeReccomend', () => {
  let component: RecipeReccomend;
  let fixture: ComponentFixture<RecipeReccomend>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecipeReccomend]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecipeReccomend);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
