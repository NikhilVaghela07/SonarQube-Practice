import { afterEach, describe, expect, it } from 'vitest';
import {
  addScrollbar,
  heightValue,
  removeScrollbar,
} from '../utils/utilities';

describe('scrollbar utilities', () => {
  afterEach(() => {
    document.documentElement.classList.remove('remove-scroll');
  });

  it('adds and removes the scrollbar class', () => {
    removeScrollbar();
    expect(document.documentElement).toHaveClass('remove-scroll');

    addScrollbar();
    expect(document.documentElement).not.toHaveClass('remove-scroll');
  });

  it('exports the layout height value', () => {
    expect(heightValue).toBe(33.33333333333333);
  });
});
