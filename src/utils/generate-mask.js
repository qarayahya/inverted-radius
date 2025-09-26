/**
 * Generate mask based on inverted radius shape type
 *
 * @param {string} shapeType - The shape type (top-left, top-right, bottom-right, bottom-left)
 * @param {string} r - Border radius
 * @param {string} s - Inverted radius size
 * @param {string} x - Horizontal offset
 * @param {string} y - Vertical offset
 * @returns {string} CSS mask property
 */
export const generateMask = (shapeType, r, s, x, y) => {
	const d = `calc(${s} + ${r})`;
	const m = `/calc(2 * ${r}) calc(2 * ${r}) radial-gradient(#000 70%, #0000 72%)`;

	switch (shapeType) {
		case "top-left":
			const gTopLeft = `conic-gradient(at ${r} ${r}, #000 75%, #0000 0)`;
			return [
				`calc(${d} + ${x}) 0 ${m}`,
				`0 calc(${d} + ${y}) ${m}`,
				`radial-gradient(${s} at 0 0, #0000 99%, #000 calc(100% + 1px)) calc(${r} + ${x}) calc(${r} + ${y})`,
				`${gTopLeft} calc(${d} + ${x}) 0`,
				`${gTopLeft} 0 calc(${d} + ${y})`,
			].join(", ");

		case "top-right":
			const gTopRight = `conic-gradient(at calc(100% - ${r}) ${r}, #0000 25%, #000 0)`;
			return [
				`calc(100% - ${d} - ${x}) 0 ${m}`,
				`100% calc(${d} + ${y}) ${m}`,
				`radial-gradient(${s} at 100% 0, #0000 99%, #000 calc(100% + 1px)) calc(-1 * ${r} - ${x}) calc(${r} + ${y})`,
				`${gTopRight} calc(-1 * ${d} - ${x}) 0`,
				`${gTopRight} 0 calc(${d} + ${y})`,
			].join(", ");

		case "bottom-right":
			const gBottomRight = `conic-gradient(from 90deg at calc(100% - ${r}) calc(100% - ${r}), #0000 25%, #000 0)`;
			return [
				`calc(100% - ${d} - ${x}) 100% ${m}`,
				`100% calc(100% - ${d} - ${y}) ${m}`,
				`radial-gradient(${s} at 100% 100%, #0000 99%, #000 calc(100% + 1px)) calc(-1 * ${r} - ${x}) calc(-1 * ${r} - ${y})`,
				`${gBottomRight} calc(-1 * ${d} - ${x}) 0`,
				`${gBottomRight} 0 calc(-1 * ${d} - ${y})`,
			].join(", ");

		case "bottom-left":
			const gBottomLeft = `conic-gradient(from 180deg at ${r} calc(100% - ${r}), #0000 25%, #000 0)`;
			return [
				`calc(${d} + ${x}) 100% ${m}`,
				`0 calc(100% - ${d} - ${y}) ${m}`,
				`radial-gradient(${s} at 0 100%, #0000 99%, #000 calc(100% + 1px)) calc(${r} + ${x}) calc(-1 * ${r} - ${y})`,
				`${gBottomLeft} calc(${d} + ${x}) 0`,
				`${gBottomLeft} 0 calc(-1 * ${d} - ${y})`,
			].join(", ");

		default:
			// Default to top-right for backward compatibility
			const gDefault = `conic-gradient(at calc(100% - ${r}) ${r}, #0000 25%, #000 0)`;
			return [
				`calc(100% - ${d} - ${x}) 0 ${m}`,
				`100% calc(${d} + ${y}) ${m}`,
				`radial-gradient(${s} at 100% 0, #0000 99%, #000 calc(100% + 1px)) calc(-1 * ${r} - ${x}) calc(${r} + ${y})`,
				`${gDefault} calc(-1 * ${d} - ${x}) 0`,
				`${gDefault} 0 calc(${d} + ${y})`,
			].join(", ");
	}
};
