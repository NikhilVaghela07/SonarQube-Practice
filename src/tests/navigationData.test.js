import { describe, expect, it } from 'vitest';
import { aboutBox, homeBox, propertiesBox } from '../utils/navigationData';

describe('navigation data', () => {
  it('provides valid routes for the home navigation boxes', () => {
    expect(homeBox.pathTo).toBe('/');
    expect(aboutBox.pathTo).toBe('/about');
    expect(propertiesBox.pathTo).toBe('/properties');
  });

  it('provides content and image sources for every box', () => {
    [homeBox, aboutBox, propertiesBox].forEach((box) => {
      expect(box.title).toBeTruthy();
      expect(box.text).toBeTruthy();
      expect(box.imgSrc).toBeTruthy();
    });
  });
});
