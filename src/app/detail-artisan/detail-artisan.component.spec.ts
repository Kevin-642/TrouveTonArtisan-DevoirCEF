import { AppModule } from '../app.module';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailArtisanComponent } from './detail-artisan.component';

describe('DetailArtisanComponent', () => {
  let component: DetailArtisanComponent;
  let fixture: ComponentFixture<DetailArtisanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AppModule] })
    .compileComponents();
    
    fixture = TestBed.createComponent(DetailArtisanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('refuse les espaces et les champs trop courts puis simule le contact', () => {
    const form = component.contactForm;
    form.setValue({name: '   ', subject: 'test', message: 'court'});
    component.onSubmit();
    expect(Object.values(form.controls).every(field => field.invalid)).toBeTrue();
    form.setValue({name: 'Ada', subject: 'Devis', message: 'Demande de devis'});
    component.onSubmit();
    expect(component.successMessage).toContain('Simulation');
    expect(form.pristine).toBeTrue();
  });
});
