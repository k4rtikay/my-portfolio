// Each row maps the daylight RGB channels and a constant offset to one
// twilight channel. Blue shadows become violet and cream highlights turn peach.
export const twilight = [
    [1.26, 0.06, -0.29, -0.025],
    [0.20, 1.00, -0.27, -0.145],
    [-0.10, 0.15, 1.48, -0.72],
];

// SVG uses straight RGB, with a separate alpha coefficient before the offset.
export const twilightFilter = [
    ...twilight.map(([r, g, b, offset]) => [r, g, b, 0, offset]),
    [0, 0, 0, 1, 0],
].flat().join(" ");
