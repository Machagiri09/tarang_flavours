/** Reliable Pexels image URLs — compressed for fast mobile loading */
export function pexels(id: number, width = 1200) {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}&dpr=1`;
}

export const images = {
  hero1: pexels(1092730, 1200),
  hero2: pexels(1132047, 1200),
  hero3: pexels(2097090, 1200),
  hero4: pexels(708777, 1200),
  miniBowl: pexels(143133, 800),
  powerBowl: pexels(2097090, 800),
  fullMealBowl: pexels(1640777, 800),
  fruitSalad: pexels(1128678, 800),
  about: pexels(2962805, 800),
  fallback: pexels(1132047, 800),
};
