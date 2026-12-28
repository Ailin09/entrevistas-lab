import { TestBed } from '@angular/core/testing';
import { PrefsService } from './prefs.service';

describe('PrefsService', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    TestBed.configureTestingModule({});
  });

  it('applies and persists the selected theme', () => {
    const prefs = TestBed.inject(PrefsService);
    prefs.setTheme('selva');

    expect(prefs.prefs().theme).toBe('selva');
    expect(document.documentElement.getAttribute('data-theme')).toBe('selva');
    expect(localStorage.getItem('entrevistas-lab:prefs')).toContain('selva');
  });
});
