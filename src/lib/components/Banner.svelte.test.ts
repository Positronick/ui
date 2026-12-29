import { render } from 'vitest-browser-svelte';
import { describe, expect, test } from 'vitest';
import ThemedHarness from '../../test-support/ThemedHarness.svelte';
import Banner from './Banner.svelte';

describe('Banner', () => {
	// The word-by-word reveal is decorative; assistive tech must get the whole
	// line at once, not letter by letter.
	test('exposes the full text to screen readers and hides the animation', async () => {
		await render(ThemedHarness, {
			theme: 'machine',
			Comp: Banner,
			componentProps: { text: 'THE MACHINE IS WATCHING' }
		});
		expect(document.querySelector('.pn-sr-only')?.textContent).toBe('THE MACHINE IS WATCHING');
		expect(document.querySelector('.pn-banner > span[aria-hidden="true"]')).not.toBeNull();
	});

	test('renders one span per word', async () => {
		await render(ThemedHarness, {
			theme: 'machine',
			Comp: Banner,
			componentProps: { text: 'A B C D' }
		});
		expect(document.querySelectorAll('.pn-banner__word')).toHaveLength(4);
	});

	// `solid` covers the Backdrop grid with the theme's base surface.
	test('solid paints a white fill in Samaritan', async () => {
		await render(ThemedHarness, {
			theme: 'samaritan',
			Comp: Banner,
			componentProps: { text: 'SOLID', solid: true }
		});
		expect(
			getComputedStyle(document.querySelector('.pn-banner') as HTMLElement).backgroundColor
		).toBe('rgb(255, 255, 255)');
	});
});
