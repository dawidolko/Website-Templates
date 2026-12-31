/* What is in the fridge, how long it keeps, and what can be cooked from it. */
export interface Food { id: string; name: string; label: string; days: number }
export const foods: Food[] = [
  { id: 'spinach', name: 'spinach', label: 'Spinach', days: 1 },
  { id: 'rice', name: 'cooked rice', label: 'Cooked rice', days: 1 },
  { id: 'milk', name: 'milk', label: 'Milk', days: 2 },
  { id: 'mushrooms', name: 'mushrooms', label: 'Mushrooms', days: 2 },
  { id: 'bread', name: 'the end of a loaf', label: 'End of a loaf', days: 3 },
  { id: 'tomatoes', name: 'tomatoes', label: 'Tomatoes', days: 3 },
  { id: 'potatoes', name: 'boiled potatoes', label: 'Boiled potatoes', days: 3 },
  { id: 'egg', name: 'the last egg', label: 'The last egg', days: 4 },
  { id: 'leek', name: 'half a leek', label: 'Half a leek', days: 5 },
  { id: 'lemon', name: 'half a lemon', label: 'Half a lemon', days: 5 },
  { id: 'yoghurt', name: 'yoghurt', label: 'Yoghurt', days: 6 },
  { id: 'carrots', name: 'carrots', label: 'Carrots', days: 9 },
  { id: 'cheese', name: 'a corner of cheese', label: 'Corner of cheese', days: 12 },
  { id: 'butter', name: 'butter', label: 'Butter', days: 20 },
  { id: 'mustard', name: 'mustard', label: 'Mustard', days: 90 },
];

export interface Dish { name: string; minutes: number; needs: string[]; steps: string[] }
export const dishes: Dish[] = [
  { name: 'Potato and spinach pan with an egg on top', minutes: 15, needs: ['potatoes', 'spinach', 'egg'], steps: ['Slice the potatoes and fry them until the edges are brown.', 'Throw in the spinach. It shrinks in a minute.', 'Break the egg into the middle, lid on, three minutes.'] },
  { name: 'Fried rice', minutes: 12, needs: ['rice', 'egg', 'carrots', 'leek'], steps: ['Cut the carrot and the leek small and fry them hot.', 'Add the cold rice and leave it alone until it crackles.', 'Push it aside, scramble the egg in the gap, mix.'] },
  { name: 'Lemon and rice soup', minutes: 14, needs: ['rice', 'egg', 'lemon'], steps: ['Heat the rice in half a litre of stock.', 'Beat the egg with the lemon juice in a cup.', 'Stir it in off the heat, so that it thickens and does not set.'] },
  { name: 'Mushroom omelette for one', minutes: 10, needs: ['egg', 'mushrooms', 'butter', 'cheese'], steps: ['Fry the mushrooms in butter until they stop hissing.', 'Pour the beaten egg around them.', 'Grate the cheese over it and fold.'] },
  { name: 'Mushrooms on toast', minutes: 9, needs: ['bread', 'mushrooms', 'butter', 'mustard'], steps: ['Toast the bread, however hard it is.', 'Fry the mushrooms in butter, stir in a spoon of mustard.', 'Put them on the toast before anybody asks.'] },
  { name: 'French toast', minutes: 10, needs: ['bread', 'egg', 'milk', 'butter'], steps: ['Beat the egg with a cup of milk.', 'Let the bread soak until it is heavy.', 'Fry it slowly in butter on both sides.'] },
  { name: 'Leek and potato gratin', minutes: 35, needs: ['leek', 'potatoes', 'milk', 'cheese'], steps: ['Soften the leek in a pan.', 'Layer it with the sliced potatoes and pour the milk over.', 'Cheese on top, 25 minutes at 200 degrees.'] },
  { name: 'Carrot soup with yoghurt', minutes: 25, needs: ['carrots', 'potatoes', 'butter', 'yoghurt'], steps: ['Fry the carrots in butter, then cover them with water.', 'When they are soft, add the potatoes and blend.', 'A spoon of yoghurt in every bowl.'] },
  { name: 'Tomato bread soup', minutes: 20, needs: ['tomatoes', 'bread', 'cheese'], steps: ['Cook the tomatoes until they fall apart.', 'Tear the bread into them and stir.', 'Grate the rind of the cheese, too.'] },
  { name: 'Rice pudding', minutes: 20, needs: ['rice', 'milk', 'lemon', 'butter'], steps: ['Simmer the rice in the milk, quietly.', 'Grate in the skin of the lemon.', 'Finish with butter and as much sugar as you admit to.'] },
  { name: 'Warm potato salad', minutes: 12, needs: ['potatoes', 'mustard', 'yoghurt', 'leek'], steps: ['Warm the potatoes in a dry pan.', 'Mix the mustard and the yoghurt.', 'Stir everything together with the leek, cut very thin.'] },
  { name: 'Spinach with yoghurt and lemon', minutes: 6, needs: ['spinach', 'yoghurt', 'lemon'], steps: ['Let the spinach fall together in a hot pan.', 'Squeeze it out, really squeeze it.', 'Stir in the yoghurt and the lemon. Eat it with a spoon.'] },
  { name: 'Baked tomatoes with cheese', minutes: 25, needs: ['tomatoes', 'cheese', 'mustard'], steps: ['Halve the tomatoes and brush them with mustard.', 'Cheese on every half.', 'Twenty minutes in a hot oven.'] },
];

/* First the dishes that use most of what is on the table, then those that need least from the fridge. */
export const cook = (taken: string[]) =>
  dishes
    .map((dish) => ({ dish, used: dish.needs.filter((need) => taken.includes(need)), missing: dish.needs.filter((need) => !taken.includes(need)) }))
    .filter(({ used }) => used.length)
    .sort((a, b) => b.used.length * 3 - b.missing.length * 2 - (a.used.length * 3 - a.missing.length * 2) || a.dish.minutes - b.dish.minutes);
