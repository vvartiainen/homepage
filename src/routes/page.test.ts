import { render } from 'svelte/server';
import { expect, it } from 'vitest';
import Page from './+page.svelte';

it('includes the project tour and contact links in the static page', () => {
	const { body } = render(Page);
	expect(body).toContain('Tour the platform');
	expect(body).not.toContain('.lab.vartiainen.io');
	expect(body).toContain('href="https://github.com/vvartiainen"');
	expect(body).toContain('href="https://www.linkedin.com/in/ville-vartiainen-9b1552112/"');
});

it('keeps email addresses out of the static page', () => {
	const { body, head } = render(Page);
	expect(head + body).not.toMatch(/mailto:|[\w.+-]+@[\w-]+\.\w/);
});

it('gives each section link a unique destination', () => {
	const { body } = render(Page);
	const links = Array.from(body.matchAll(/href="#([^"]+)"/g), (match) => match[1]);
	const ids = Array.from(body.matchAll(/ id="([^"]+)"/g), (match) => match[1]);
	expect(links).toEqual(expect.arrayContaining(['projects', 'experience', 'contact']));
	for (const link of links) {
		expect(ids.filter((id) => id === link)).toHaveLength(1);
	}
});

it('renders the theme toggle defaulting to dark mode', () => {
	const { body } = render(Page);
	expect(body).toContain('aria-label="Switch to light mode"');
});
