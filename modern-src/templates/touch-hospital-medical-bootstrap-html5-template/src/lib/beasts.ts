/*
 * The eight animals of the floors, drawn from simple shapes on a field of 400 by 400 with the ground
 * at 380. --beast is the body, --wall the wall behind, white and near black are the same everywhere.
 */
const eye = (x: number, y: number, r: number) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x}" cy="${y}" r="${r * 0.5}" fill="#10182a"/>`;
const mirror = (inner: string) => `${inner}<g transform="matrix(-1 0 0 1 400 0)">${inner}</g>`;

const duck = `<path d="M196 350v26M250 350v26" stroke="#10182a" stroke-width="10" stroke-linecap="round"/><path d="M92 180C92 262 104 356 220 360 310 362 352 300 366 206 340 226 312 232 280 226 236 216 184 238 182 176Z"/><circle cx="136" cy="160" r="54"/><path d="M90 146 32 168l54 24z" fill="#fff"/><circle cx="122" cy="148" r="9" fill="#fff"/><path d="M200 278c30 44 96 36 118-14-34 14-76 18-118 14z" fill="var(--wall)"/>`;

export const beasts: Record<string, string> = {
  frog:
    mirror('<ellipse cx="86" cy="322" rx="66" ry="50"/><path d="M34 376h84" stroke="var(--beast)" stroke-width="18" stroke-linecap="round"/>') +
    '<path d="M72 300C62 190 120 132 200 132s138 58 128 168c-4 50-60 78-128 78S76 350 72 300z"/><path d="M118 330c6-40 40-60 82-60s76 20 82 60c-20 30-144 30-164 0z" fill="var(--wall)" opacity=".5"/>' +
    '<circle cx="128" cy="118" r="46"/><circle cx="272" cy="118" r="46"/>' + eye(128, 114, 28) + eye(272, 114, 28) +
    '<path d="M112 208q88 66 176 0" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>',
  octopus:
    '<g fill="none" stroke="var(--beast)" stroke-width="32" stroke-linecap="round"><path d="M128 236C60 262 24 214 50 160"/><path d="M272 236C340 262 376 214 350 160"/>' + mirror('<path d="M140 250C122 330 58 300 36 362"/><path d="M164 262C160 330 112 336 100 372"/><path d="M190 266C190 330 168 350 170 374"/>') + '</g>' +
    '<path d="M104 190C104 84 150 48 200 48s96 36 96 142c0 44-20 56-20 82H124c0-26-20-38-20-82z"/>' + eye(166, 178, 24) + eye(234, 178, 24) +
    '<path d="M178 226q22 18 44 0" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><g fill="#fff"><circle cx="47" cy="192" r="5"/><circle cx="58" cy="216" r="5"/><circle cx="80" cy="232" r="5"/></g><path d="M326 116h44M348 94v44" stroke="#fff" stroke-width="16"/>',
  fox:
    '<path d="M236 372c120 22 176-66 120-172-4 66-56 90-120 98z"/><path d="M356 200c18 34 24 66 16 96-16-14-34-18-52-14 20-20 34-46 36-82z" fill="#fff"/><path d="M130 380c-8-104 22-152 70-152s78 48 70 152z"/><path d="M168 380c-4-74 10-112 32-112s36 38 32 112z" fill="#fff"/>' +
    '<path d="M86 44l58 56h112l58-56 6 126-120 104L80 170z" stroke="var(--beast)" stroke-width="16" stroke-linejoin="round"/>' + mirror('<path d="M80 172l118 102c4-40-34-92-118-102z" fill="#fff"/><path d="M98 72l34 34-32 22z" fill="var(--wall)"/><circle cx="150" cy="164" r="11" fill="#10182a"/>') + '<ellipse cx="200" cy="264" rx="17" ry="13" fill="#10182a"/>',
  flamingo:
    '<g fill="none" stroke="var(--beast)" stroke-linecap="round"><path d="M222 256v120" stroke-width="10"/><path d="M196 378h52" stroke-width="10"/><path d="M250 250l40 52-64 16" stroke-width="10" stroke-linejoin="round"/><path d="M160 214C50 214 62 124 116 122S160 62 116 52" stroke-width="27"/></g><path d="M134 214c14-76 146-92 238 6-60 52-198 72-238-6z"/><path d="M208 204c40-22 88-14 126 14-44 20-92 20-126-14z" fill="var(--wall)" opacity=".55"/>' +
    '<circle cx="114" cy="54" r="27"/><path d="M98 34C62 36 52 66 62 96c12-12 26-20 46-22z" fill="#fff"/><path d="M59 78c-2 8 0 14 3 18 6-7 12-11 19-15z" fill="#10182a"/><circle cx="116" cy="48" r="7" fill="#fff"/>',
  whale:
    '<path d="M18 236c0-86 84-124 170-108 78 14 104 74 138 62-2-28-22-44-28-66 26-2 46 8 54 30 8-22 26-34 48-32 0 40-20 62-34 74-6 92-86 148-184 148C84 344 18 304 18 236z"/><path d="M26 268c60 24 170 34 274 14-32 40-78 62-130 62-72 0-126-28-144-76z" fill="#fff"/><g stroke="var(--beast)" stroke-width="7" fill="none" stroke-linecap="round"><path d="M70 300c70 22 140 22 206 4M100 324c50 12 90 12 134 0"/></g>' + eye(96, 226, 15) +
    '<g fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"><path d="M160 100c2-44-34-60-52-32M160 100c-2-44 34-60 52-32"/></g>',
  duck: `<g transform="translate(-26 76) scale(.8)">${duck}</g><g transform="translate(262 281) scale(.26)">${duck}</g><g transform="translate(350 281) scale(.26)">${duck}</g>`,
  swift:
    '<path d="M224 214C196 122 112 70 4 82c78 28 124 80 160 168zM214 218C250 116 322 50 404 40c-54 62-94 126-134 216z"/><path d="M144 256c0-34 40-54 78-46 44 10 64 46 88 88l58 66-56-20-10 42-46-66c-62 2-112-24-112-64z"/><path d="M146 250l-26 10 28 12z" fill="#10182a"/><path d="M150 272c12 26 40 40 76 44-6-28-40-46-76-44z" fill="#fff"/><circle cx="182" cy="244" r="9" fill="#fff"/><g fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"><path d="M20 330h84M50 356h96"/></g>',
  owl:
    '<path d="M96 190c0-70 26-108 14-154 34 24 62 28 90 28s56-4 90-28c-12 46 14 84 14 154v106c0 52-44 82-104 82S96 348 96 296z"/>' + mirror('<path d="M96 200c-34 40-38 96-8 136 22-22 30-88 8-136z"/>') +
    '<circle cx="152" cy="150" r="48" fill="#fff"/><circle cx="248" cy="150" r="48" fill="#fff"/><circle cx="156" cy="152" r="25" fill="#10182a"/><circle cx="244" cy="152" r="25" fill="#10182a"/><path d="M182 184h36l-18 34z" fill="var(--wall)"/><g fill="none" stroke="var(--wall)" stroke-width="8" stroke-linecap="round"><path d="M140 262q15 18 30 0 15 18 30 0 15 18 30 0 15 18 30 0M155 300q15 18 30 0 15 18 30 0 15 18 30 0M170 336q15 18 30 0 15 18 30 0"/></g>',
};
