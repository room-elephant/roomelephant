/**
 * Draws the logo and writes the site's icons to public/:
 *   npm run logo
 * To also export it as a PNG of any size, with a transparent background:
 *   npm run logo -- 1024 ~/Desktop/logo.png
 */
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const COLORS = {
	room: '#5f7fa8',
	line: '#1d2733',
	body: '#f8f8f5',
	ear: '#c2ccd8',
	/** Ear in the 16px icon, where the normal one looks grey. */
	smallEar: '#b3c6dc',
	tusk: '#ffffff',
};

// Shapes, on a 128×128 canvas.
const ROOM = 'M18 22H72L80 38 92 44 86 62 98 80 86 98 92 124H18A14 14 0 0 1 4 110V36A14 14 0 0 1 18 22Z';
const PIECES = 'M106 92l18-6-6 18ZM100 110l18 4-13 11ZM76 4l16 3-9 13Z';
const BODY =
	'M-10 84C8 66 20 60 30 58C34 40 50 31 64 36C74 40 79 48 85 55C95 53 100 43 98 30C97 22 95 18 96 12C98 4 112 3 115 12C121 38 116 66 97 81C92 86 86 89 80 90C81 98 76 103 68 103C63 103 59 101 56 98C56 108 58 122 62 140H-10Z';
const TUSK = 'M77 84C86 88 96 85 104 74C106 88 94 99 80 95C76 93 75 87 77 84Z';
const EAR = 'M50 56C42 42 20 42 12 54C5 66 11 88 25 102C31 108 38 104 40 96C42 90 50 88 53 78C55 70 54 62 50 56Z';
/** Keeps the elephant inside the room's left and bottom walls, and lets it out at the top and right. */
const WALLS = 'M4-10H140V124H18A14 14 0 0 1 4 110Z';

/** The small version, for 16px, has thicker lines and no tusk or loose pieces. */
function logo({ small = false } = {}) {
	const c = COLORS;
	const outline = (width) => `stroke="${c.line}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"`;
	return [
		'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">',
		`<clipPath id="walls"><path d="${WALLS}"/></clipPath>`,
		`<path d="${ROOM}${small ? '' : PIECES}" fill="${c.room}"/>`,
		'<g clip-path="url(#walls)">',
		`<path d="${BODY}" fill="${c.body}" ${outline(small ? 8 : 6)}/>`,
		small ? '' : `<path d="${TUSK}" fill="${c.tusk}" ${outline(5)}/>`,
		`<path d="${EAR}" fill="${small ? c.smallEar : c.ear}" ${outline(small ? 7 : 6)}/>`,
		'</g>',
		small ? `<circle cx="70" cy="62" r="6.5" fill="${c.line}"/>` : `<circle cx="69" cy="62" r="5" fill="${c.line}"/>`,
		'</svg>\n',
	].join('');
}

/** Renders at the target size, so large exports stay sharp. */
const png = (svg, size) =>
	sharp(Buffer.from(svg), { density: Math.max(600, (72 * size) / 128) })
		.resize(size, size)
		.png({ compressionLevel: 9 })
		.toBuffer();

/** Packs PNGs into an .ico file: a 6-byte header, a 16-byte entry per image, then the images. */
function ico(images) {
	const header = Buffer.alloc(6 + 16 * images.length);
	header.writeUInt16LE(1, 2);
	header.writeUInt16LE(images.length, 4);
	let offset = header.length;
	images.forEach(({ size, data }, i) => {
		const entry = 6 + 16 * i;
		header[entry] = size;
		header[entry + 1] = size;
		header.writeUInt16LE(1, entry + 4);
		header.writeUInt16LE(32, entry + 6);
		header.writeUInt32LE(data.length, entry + 8);
		header.writeUInt32LE(offset, entry + 12);
		offset += data.length;
	});
	return Buffer.concat([header, ...images.map((image) => image.data)]);
}

const [size, file] = process.argv.slice(2);
if (size && !(Number.isInteger(Number(size)) && Number(size) > 0 && file)) {
	console.error('Usage: npm run logo -- [size in pixels] [file.png]');
	process.exit(1);
}

const full = logo();
const publicFile = (name) => new URL(`../public/${name}`, import.meta.url);

await writeFile(publicFile('favicon.svg'), full);
await writeFile(
	publicFile('favicon.ico'),
	ico([
		{ size: 16, data: await png(logo({ small: true }), 16) },
		{ size: 32, data: await png(full, 32) },
		{ size: 48, data: await png(full, 48) },
	]),
);
await writeFile(
	publicFile('apple-touch-icon.png'),
	await sharp({ create: { width: 180, height: 180, channels: 3, background: '#ffffff' } })
		.composite([{ input: await png(full, 140), left: 20, top: 20 }])
		.png({ palette: true })
		.toBuffer(),
);
if (size) await writeFile(file, await png(full, Number(size)));
