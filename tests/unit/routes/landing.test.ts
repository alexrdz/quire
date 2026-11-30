import { describe, it, expect } from 'vitest';
import { render } from 'svelte/server';
import Page from '../../../src/routes/(site)/+page.svelte';

describe('Landing +page.svelte', () => {
	it('renders landing page via SSR without errors', () => {
		const res = render(Page);
		expect(res.html).toBeDefined();
		expect(res.html).toContain('Quire');
		expect(res.html).toContain('Keep the night');
		expect(res.html).toContain('Digital tickets vanish.');
		expect(res.html).toContain('The Neon Velvet');
	});
});
