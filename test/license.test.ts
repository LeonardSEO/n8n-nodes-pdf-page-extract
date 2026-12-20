import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

it('points npm users to the fork license and preserves the upstream MIT grant', () => {
	const manifest = JSON.parse(readFileSync('package.json', 'utf8'));
	expect(manifest.license).toBe('SEE LICENSE IN LICENSE.md');

	const terms = readFileSync('LICENSE.md', 'utf8');
	expect(terms).toContain('SPDX-License-Identifier: LicenseRef-MITNC-1.0');
	expect(terms).toContain('MIT License\n\nCopyright (c) 2025 Oscar');
	expect(terms).toContain(
		'Permission is hereby granted, free of charge, to any person obtaining a copy',
	);
});
