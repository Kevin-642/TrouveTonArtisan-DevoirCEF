import { TestBed } from '@angular/core/testing';

import { ArtisansDataServiceService } from './artisans-data-service.service';

describe('ArtisansDataServiceService', () => {
  let service: ArtisansDataServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ArtisansDataServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('répartit les 17 artisans sans doublon', () => {
    const groups = ['Bâtiment', 'Services', 'Fabrication', 'Alimentation']
      .map(category => service.getArtisansByCategory(category));
    expect(groups.map(group => group.length)).toEqual([5, 6, 3, 3]);
    expect(new Set(groups.flat().map(item => item.id)).size).toBe(17);
    expect(service.getTopArtisans().length).toBe(3);
  });

  it('cherche par nom, métier ou ville et ignore les espaces et accents', () => {
    for (const query of ['vallis', ' PLOMBIER ', 'Vienne', 'chambery']) {
      service.searchArtisans(query).subscribe(items => expect(items.length).toBeGreaterThan(0));
    }
    service.searchArtisans('   ').subscribe(items => expect(items).toEqual([]));
  });
});
