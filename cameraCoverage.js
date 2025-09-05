/**
 * Check if given cameras fully cover the required range.
 * @param {[number, number]} requiredDistance
 * @param {[number, number]} requiredLight
 * @param {Array} cameras
 * @returns {boolean}
 */
function canCover(requiredDistance, requiredLight, cameras) {
    const [dMin, dMax] = requiredDistance;
    const [lMin, lMax] = requiredLight;

    for (let d = dMin; d <= dMax; d++) {
        for (let l = lMin; l <= lMax; l++) {
            let ok = false;
            for (const cam of cameras) {
                if (
                    d >= cam.distanceMin && d <= cam.distanceMax &&
                    l >= cam.lightMin && l <= cam.lightMax
                ) {
                    ok = true;
                    break;
                }
            }
            if (!ok) return false; // found a gap
        }
    }
    return true;
}

const requiredDistance = [1, 10];
const requiredLight = [1, 5];

const cameras = [
    { distanceMin: 1, distanceMax: 5, lightMin: 1, lightMax: 3 },
    { distanceMin: 6, distanceMax: 10, lightMin: 1, lightMax: 3 }, // ← changed lightMin to 1
    { distanceMin: 1, distanceMax: 10, lightMin: 4, lightMax: 5 }
];

console.log("Can cover requirements?", canCover(requiredDistance, requiredLight, cameras));
