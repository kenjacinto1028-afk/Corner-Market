'use strict';

const products = [
  { name: 'Clementines', price: 300, cost: 125, color: '#ffad62', weight: 2 },
  { name: 'Sourdough', price: 500, cost: 225, color: '#c78c64', weight: 1 },
  { name: 'Tomatoes', price: 350, cost: 150, color: '#ec8397', weight: 1 },
  { name: 'Eggs', price: 450, cost: 200, color: '#f6e2ca', weight: 0 },
  { name: 'Shelf-stable milk', price: 400, cost: 175, color: '#65adb1', weight: 3 },
  { name: 'Basil', price: 250, cost: 100, color: '#a4cf8d', weight: 0 },
  { name: 'Local honey', price: 650, cost: 275, color: '#efb757', weight: 2 },
  { name: 'Apples', price: 350, cost: 150, color: '#dd737d', weight: 2 },
  { name: 'Water', price: 200, cost: 75, color: '#82cadf', weight: 3, storage: 'fridge' },
  { name: 'Soda', price: 325, cost: 125, color: '#b599da', weight: 3, storage: 'fridge' },
  { name: 'Juice', price: 425, cost: 175, color: '#f4b76c', weight: 3, storage: 'fridge' },
  { name: 'Ice cream', price: 550, cost: 225, color: '#ebc2dd', weight: 2, storage: 'fridge' },
  { name: 'Frozen chicken', price: 725, cost: 325, color: '#dfaf9e', weight: 3, storage: 'freezer' },
  { name: 'Frozen pork', price: 775, cost: 350, color: '#d99ca5', weight: 3, storage: 'freezer' },
  { name: 'Frozen fish', price: 800, cost: 350, color: '#9cc2d4', weight: 3, storage: 'freezer' },
  { name: 'Frozen beef', price: 900, cost: 425, color: '#d3909d', weight: 3, storage: 'freezer' },
  { name: 'Frozen hot dogs', price: 600, cost: 250, color: '#ddab92', weight: 2, storage: 'freezer' },
  { name: 'Rice', price: 450, cost: 175, color: '#e8d9a6', weight: 3, category: 'Pantry' },
  { name: 'Pasta', price: 350, cost: 125, color: '#e6bc79', weight: 2, category: 'Pantry' },
  { name: 'Canned beans', price: 300, cost: 100, color: '#bc8fa7', weight: 3, category: 'Pantry' },
  { name: 'Cooking oil', price: 600, cost: 250, color: '#e6c47b', weight: 3, category: 'Pantry' },
  { name: 'Baguette', price: 425, cost: 175, color: '#d6aa73', weight: 1, category: 'Bakery' },
  { name: 'Dinner rolls', price: 475, cost: 200, color: '#c89076', weight: 1, category: 'Bakery' },
  { name: 'Crackers', price: 375, cost: 150, color: '#c9b67d', weight: 1, category: 'Snacks' },
  { name: 'Chocolate', price: 450, cost: 175, color: '#a38bbb', weight: 1, category: 'Snacks' },
  { name: 'Yogurt', price: 400, cost: 150, color: '#b3a6cf', weight: 2, category: 'Dairy', storage: 'fridge' },
  { name: 'Cheddar', price: 650, cost: 275, color: '#e6af78', weight: 2, category: 'Dairy', storage: 'fridge' },
  { name: 'Dish soap', price: 500, cost: 200, color: '#91bfb0', weight: 2, category: 'Household' },
  { name: 'Paper towels', price: 500, cost: 175, color: '#ccbfdb', weight: 1, category: 'Household' },
  { name: 'Frozen peas', price: 450, cost: 175, color: '#a8c698', weight: 2, category: 'Frozen', storage: 'freezer' },
  { name: 'Calamansi', price: 325, cost: 125, color: '#94ab53', weight: 1, category: 'Produce', seasonal: true },
  { name: 'Philippine mangoes', price: 525, cost: 225, color: '#f4b550', weight: 2, category: 'Produce', seasonal: true },
  { name: 'Saba bananas', price: 400, cost: 175, color: '#dec576', weight: 2, category: 'Produce', seasonal: true },
  { name: 'Pandesal', price: 325, cost: 125, color: '#d3a173', weight: 1, category: 'Bakery', bakeryExpansion: true },
  { name: 'Ensaymada', price: 475, cost: 200, color: '#edc879', weight: 0, category: 'Bakery', bakeryExpansion: true },
  { name: 'Ube rolls', price: 450, cost: 175, color: '#ba90c0', weight: 1, category: 'Bakery', bakeryExpansion: true },
];
const expandedBakes = products.flatMap((product, id) => product.bakeryExpansion ? [id] : []);
const catalogReleases = [
  {day: 3, name: 'Apples and baguettes', items: [7, 21]},
  {day: 6, name: 'Dinner rolls and seasonal fruit', items: [22, 30, 31, 32], note: 'Ada’s seasonal crate rotates daily.'},
  {day: 9, name: 'Pantry staples', items: [6, 17, 18, 19, 20], note: 'Open Pantry to order staples. Local honey has its own upgrade.'},
  {day: 12, name: 'Chilled dairy and drinks', items: [8, 9, 10, 25, 26], note: 'Put a fridge on the floor. Drinks also need their category upgrade.'},
  {day: 15, name: 'Snacks, desserts, and specialty bakes', items: [11, 23, 24, 33, 34, 35], note: 'Shop upgrades open these sections. Ice cream needs a compatible display.'},
  {day: 18, name: 'Frozen and household goods', items: [12, 13, 14, 15, 16, 27, 28, 29], note: 'Unlock the categories and add a freezer for frozen goods.'},
];
const playerBasketCapacity = 4;
const floorFinishes = [
  {key: 'classic', name: 'Classic checker tile', price: 0},
  {key: 'oak', name: 'Honey oak boards', price: 1200, description: 'Warm wood planks with a staggered grain.'},
  {key: 'terrazzo', name: 'Cream terrazzo', price: 1500, description: 'A light stone floor with small flecks of colored tile.'},
  {key: 'sage', name: 'Sage ceramic tile', price: 1700, description: 'Muted green glazed tiles with light grout.'},
];
const supplierSorts = {name: 'Name A–Z', price: 'Lowest unit price', demand: 'Biggest stock gaps', stock: 'Most available'};
const menuIcons = {
  planner: '▦', farmer: '📦', prices: '◉', bakery: '🥖', forecast: '☀', staff: '♟', upgrades: '⬆',
  storefront: '🏪', features: '★', bundles: '▧', market: '🏕', calendar: '▦', community: '🤝', board: '📌',
  projects: '⚒', specialties: '◆', departments: '▤', ledger: '📋', journal: '📖', scrapbook: '▣',
  'store-sign': '▰', appearance: '☺', display: '▣', sound: '♪', gameplay: '⚙', quests: '✦', restock: '▤',
  'evening-special': '☾',
};
const shopperSpeechTime = remark => Math.max(7200, Math.min(16000, 4100 + remark.length * 92));
const storeSignStyles = {wood: 'Carved wood', enamel: 'Blue enamel', awning: 'Striped awning', tile: 'Clay tile'};
const bakeryFurniture = [
  {kind: 'bread-rack', name: 'Bread rack', capacity: 6, items: [1, 21, 22, 33], price: 1100,
    description: 'An open rack for sourdough, baguettes, dinner rolls, and pandesal.'},
  {kind: 'pastry-case', name: 'Pastry case', capacity: 5, items: [34, 35], price: 1450, requires: 'bakeryExpansion',
    description: 'A glass-front case for ensaymada and ube rolls.'},
];
const seasonalProducts = products.flatMap((product, id) => product.seasonal ? [id] : []);
const seasonalCrateSize = 3;
const seasonalSupplier = 0;
const featureThemes = [
  {name: 'Pancake Morning', items: [3, 4, 0, 31]},
  {name: 'Rainy-Day Kitchen', items: [1, 2, 5, 19]},
  {name: 'Garden Picnic', items: [21, 2, 5, 7]},
  {name: 'Island Fruit', items: [30, 31, 32, 0]},
];
const communityRequests = [
  {shopper: 2, name: 'Garden lunch', items: [1, 2, 5, 3, 7], swaps: {1: 21, 7: 31}},
  {shopper: 1, name: 'Pancake club breakfast', items: [3, 4, 0, 7, 1], swaps: {0: 32, 1: 22}},
  {shopper: 0, name: 'Neighbors’ toast night', items: [1, 2, 5, 4, 0], swaps: {1: 21, 0: 30}},
];
const neighborhoodEvents = [
  {key: 'pancakes', name: 'Pancake Morning', items: [3, 4, 0, 31], note: 'Neighbors are making weekend breakfast.'},
  {key: 'garden', name: 'Garden Potluck', items: [1, 2, 5, 21], note: 'The garden club is setting up a shared lunch.'},
  {key: 'fruit', name: 'Fruit Swap', items: [7, 30, 31, 32, 0], note: 'Neighbors are bringing fruit to share.'},
  {key: 'soup', name: 'Soup Night', items: [1, 2, 5, 19], note: 'The community kitchen is hosting a shared supper.'},
];
const lanternEvening = {key: 'lantern', name: 'Lantern Evening', items: [2, 5, 1, 3],
  note: 'Paper lanterns go up at dusk. Neighbors are picking up groceries for a shared supper.'};
const weeklyQuests = [
  {name: 'Fresh for the block', description: 'Sell 8 produce items', kind: 'Produce', goal: 8, reward: 400},
  {name: 'A favor for a neighbor', description: 'Fulfill 1 community order', kind: 'community', goal: 1, reward: 450},
  {name: 'Better together', description: 'Sell 3 custom bundles', kind: 'bundle', goal: 3, reward: 500},
  {name: 'Breakfast for neighbors', description: 'Sell 8 bakery or dairy items', kind: 'breakfast', goal: 8, reward: 400},
];
const specialties = [
  {key: 'general', name: 'General store', description: 'Run the shop with the full catalog.'},
  {key: 'produce', category: 'Produce', name: 'Seasonal produce stand', description: 'Ada brings one extra seasonal crate each day.'},
  {key: 'bakery', category: 'Bakery', name: 'Bakery preorder counter', description: 'Regulars can reserve a three-item order with two breads and eggs.'},
  {key: 'dairy', category: 'Dairy', name: 'Dairy counter', description: 'Pay 12% less on dairy stock from suppliers.'},
];
const specialtyReputation = 7;
const regularFollowups = [
  {title: 'Toast at the landing', item: 2, story: 'Mrs. Vale left the hall light on and brought out an extra plate. Now everyone on the landing wants a turn making toast.',
    recipe: 'Balcony toast · Rub warm toast with a cut tomato and finish with basil.'},
  {title: 'A seat at breakfast', item: 3, story: 'My niece made place cards for the pancake club. She put yours beside the griddle, so you can judge the first pancake.',
    recipe: 'Breakfast pancakes · Serve small pancakes with warm fruit and a spoonful of honey.'},
  {title: 'The garden table', item: 5, story: 'We moved a long table beside the herb beds. There’s room for anyone who wants lunch, and we saved you a little pot of herbs.',
    recipe: 'Garden picnic bread · Toss torn bread with tomatoes and herbs, then let it sit while you set the table.'},
];
const shopProjects = [
  {kind: 'bakery-nook', name: 'Bakery nook', shortName: 'Bakery', category: 'Bakery', price: 3600, capacity: 7, items: [1, 21, 22]},
  {kind: 'produce-stand', name: 'Seasonal produce stand', shortName: 'Produce', category: 'Produce', price: 4000, capacity: 7, items: [30, 31, 32, 2, 7]},
  {kind: 'cold-wall', name: 'Refrigerated wall', shortName: 'Cold wall', category: 'Dairy', price: 4900, capacity: 8, items: [25, 26, 10, 11]},
];
const shopperPersonalities = [
  {name: 'Recipe planner', note: 'Starts with a list and sticks to it.', extras: 0, patience: 1},
  {name: 'Bundle hunter', note: 'Looks for a deal on groceries they already need.', extras: 1, patience: 1, deal: 4},
  {name: 'Curious browser', note: 'Browses longer and looks for seasonal groceries.', extras: 3, patience: 1.3, seasonal: true},
  {name: 'Price comparer', note: 'Checks prices closely and leaves marked-up items behind.', extras: 1, patience: 1.2, cap: .94},
  {name: 'Quick-trip shopper', note: 'Shops quickly and buys up to two items.', extras: 0, patience: .7, limit: 2},
];
const regularPersonalities = [0, 1, 2, 2, 4, 0, 4, 2, 0, 1, 3, 2, 3, 2];
const shopperChatter = [
  ['I brought my list.', 'Just a few things for the recipe.', 'I know what I’m making tonight.'],
  ['Any good deals today?', 'I like a good bundle.', 'Let’s see what goes together.'],
  ['What’s in season?', 'Something new would be nice.', 'This is a nice spot to browse.'],
  ['I’m keeping to a budget.', 'Let me check that price.', 'I’m comparing a few prices today.'],
  ['Just a quick stop!', 'One thing and I’m off.', 'I’ll be on my way in a minute.'],
];
const weekendVenues = [
  {name: 'Neighborhood Green', fee: 0, visitors: 5, categories: ['Produce', 'Bakery'], color: 'green',
    vendor: 'Picnic stall', trades: [{give: 2, units: 2, receive: 21, quantity: 2}, {give: 3, units: 2, receive: 7, quantity: 3}],
    activity: {name: 'Community tasting', goal: 2, reward: 250, detail: 'Offer samples to two different shoppers.'}},
  {name: 'Riverside Market', fee: 350, visitors: 7, categories: ['Produce', 'Drinks', 'Snacks'], color: 'river', salesToUnlock: 12, weekendsToUnlock: 3,
    vendor: 'Riverside refreshments', trades: [{give: 7, units: 2, receive: 10, quantity: 2}, {give: 2, units: 2, receive: 23, quantity: 2}],
    activity: {name: 'Grab-and-go display', goal: 3, reward: 425, detail: 'Sell the featured item to three shoppers who noticed the front display.'}},
  {name: 'Town Square Fair', fee: 650, visitors: 9, categories: ['Bakery', 'Dairy', 'Pantry', 'Dessert'], color: 'square', salesToUnlock: 22, weekendsToUnlock: 4,
    vendor: 'Town Square provisions', trades: [{give: 0, units: 2, receive: 22, quantity: 2}, {give: 3, units: 2, receive: 18, quantity: 3}],
    activity: {name: 'Themed bundle contest', goal: 2, reward: 650, detail: 'Sell two of your custom bundles. Include at least two bakery, dairy, or pantry groceries per bundle.'}},
];
const stallWalkDuration = 2200;
const stallUpgrades = [
  {key: 'space', name: 'Stock crates', price: 750, limit: 2, description: 'Adds four spaces to carry stock.'},
  {key: 'canopy', name: 'Striped canopy', price: 400, limit: 1, description: 'Adds a striped canopy to your stand.'},
  {key: 'flowers', name: 'Flower box', price: 450, limit: 1, description: 'Decorates your counter and attracts one more shopper.'},
];
const baseCategories = ['Produce', 'Bakery', 'Produce', 'Dairy', 'Dairy', 'Produce', 'Pantry', 'Produce',
  'Drinks', 'Drinks', 'Drinks', 'Dessert', 'Frozen', 'Frozen', 'Frozen', 'Frozen', 'Frozen'];
const suppliers = [
  { name: 'Ada', label: 'Farmer Ada', categories: ['Produce', 'Dairy', 'Pantry'], factor: .94, bonus: ['Produce'], units: 2, discount: .06, portrait: 'ada',
    effect: 'Extra produce stock and lower produce prices.', greeting: '“Have a look at today’s crate. I packed it after the morning harvest.”' },
  { name: 'Milo', label: 'Milo’s Bakery', categories: ['Bakery', 'Snacks', 'Pantry'], factor: .97, bonus: ['Bakery', 'Snacks'], units: 3, discount: .1, portrait: 'milo',
    effect: 'Three extra units and lower prices on bakery goods and snacks.', greeting: '“There’s a loaf cooling by the window. I left the crust nice and thick.”' },
  { name: 'Bea', label: 'Bea’s Cold Supply', categories: ['Drinks', 'Dairy', 'Dessert', 'Frozen'], factor: .96, bonus: ['Drinks', 'Dairy', 'Dessert', 'Frozen'], units: 4, discount: .06, portrait: 'bea',
    effect: 'Four extra units and lower prices on chilled and frozen stock.', greeting: '“The cooler’s packed. What would you like for the fridge today?”' },
  { name: 'Jules', label: 'Jules Wholesale', categories: null, factor: 1.02, bonus: ['Household', 'Pantry'], units: 2, discount: .04, portrait: 'jules',
    effect: 'Carries every unlocked category, with extra pantry and household stock.', greeting: '“Here’s the delivery slip. Let’s check what you’re running low on.”' },
  { name: 'Tala', label: 'Tala’s Panaderya', categories: ['Bakery'], items: [22, ...expandedBakes],
    factor: .91, bonus: ['Bakery'], units: 5, discount: .09, portrait: 'tala',
    effect: 'Stocks extra dinner rolls, pandesal, ensaymada, and ube rolls.',
    greeting: '“I bake the rolls early so they’re ready for your morning display.”' },
  { name: 'Belen', label: 'Belen’s Pantry Co-op', categories: ['Pantry', 'Household'],
    factor: .97, bonus: [], units: 0, discount: 0, steadyStock: 6, portrait: 'belen',
    effect: 'Offers six units of each unlocked pantry and household product per day at steady prices.',
    greeting: '“Tell me what you use every week. I keep those staples in stock.”' },
];
const starterCategories = ['Produce', 'Bakery', 'Dairy'];
const starterSuppliers = [0, 3];
const categoryUnlocks = [
  { category: 'Pantry', price: 1000, description: 'Rice, pasta, beans, and cooking oil. Tessa visits for pantry staples.' },
  { category: 'Drinks', price: 850, description: 'Water, soda, and juice. Eli visits for drinks. Requires a fridge to display.' },
  { category: 'Dessert', price: 800, description: 'Ice cream. Cleo visits for dessert. Requires a fridge to display.' },
  { category: 'Frozen', price: 1400, description: 'Frozen meat, fish, and peas. Gabe visits for frozen groceries. Requires a freezer to display.' },
  { category: 'Snacks', price: 900, description: 'Crackers and chocolate. Nia visits for snacks.' },
  { category: 'Household', price: 1200, description: 'Dish soap and paper towels. Omar visits for household supplies.' },
];

const neighbors = [
  {
    name: 'Mina', coat: '#d28eaa', skin: '#bb825f', hair: '#504454', basket: [1, 2, 5], payment: 'card',
    interests: ['Pantry', 'Produce', 'Bakery'], budget: 2200, limit: 1.18,
    greeting: '“I’m making something simple for Friday dinner. Could you set these aside for me?”',
    request: 'Sourdough, tomatoes, and basil for Friday dinner.',
    recipe: 'Mina’s tomato toast',
    directions: 'Toast thick slices of sourdough. Rub with garlic and pile on chopped tomatoes and torn basil.',
  },
  {
    name: 'Ren', coat: '#e4bf78', skin: '#e2bda2', hair: '#4d5865', basket: [0, 3, 4], payment: 'cash',
    interests: ['Dairy', 'Drinks', 'Dessert', 'Snacks', 'Produce'], budget: 1850, limit: 1.12,
    greeting: '“My niece is visiting. We’re making pancakes in the morning.”',
    request: 'Clementines, eggs, and milk for a pancake breakfast.',
    recipe: 'Ren’s clementine pancakes',
    directions: 'Stir clementine zest into your pancake batter. Serve with fresh segments and a spoonful of honey.',
  },
  {
    name: 'Jo', coat: '#88c4af', skin: '#d8a789', hair: '#8e675b', basket: [0, 1, 3], payment: 'cash',
    interests: ['Frozen', 'Household', 'Pantry', 'Produce'], budget: 2400, limit: 1.23,
    greeting: '“I’m taking lunch to the community garden. I think we’ll eat outside today.”',
    request: 'Clementines, eggs, and sourdough for a garden lunch.',
    recipe: 'Jo’s picnic egg sandwiches',
    directions: 'Mash boiled eggs with a little mustard. Spoon onto sourdough and pack clementines for dessert.',
  },
  { name: 'Nora', coat: '#c2a1d8', skin: '#d5a28d', hair: '#685166', basket: [7, 2, 21], payment: 'card',
    interests: ['Produce', 'Bakery'], budget: 1600, limit: 1.17, greeting: '“I’m picking up a few things for lunch.”' },
  { name: 'Sam', coat: '#88b5c8', skin: '#ac7357', hair: '#453a45', basket: [3, 21, 4], payment: 'cash',
    interests: ['Dairy', 'Bakery'], budget: 1700, limit: 1.15, greeting: '“I’m putting together breakfast for tomorrow.”' },
  { name: 'Tessa', category: 'Pantry', coat: '#c2b17e', skin: '#876056', hair: '#4a3e41', basket: [17, 18], payment: 'cash',
    interests: ['Pantry'], budget: 1650, limit: 1.2, greeting: '“I like to keep the pantry full of easy dinner ingredients.”' },
  { name: 'Eli', category: 'Drinks', coat: '#82c1d1', skin: '#d6ac84', hair: '#4e4754', basket: [8, 10], payment: 'card',
    interests: ['Drinks'], budget: 1400, limit: 1.2, greeting: '“Do you have something cold to drink?”' },
  { name: 'Cleo', category: 'Dessert', coat: '#da9cbd', skin: '#aa765f', hair: '#654958', basket: [11], payment: 'card',
    interests: ['Dessert'], budget: 1000, limit: 1.2, greeting: '“I came in to see if you had ice cream.”' },
  { name: 'Gabe', category: 'Frozen', coat: '#9e9dcf', skin: '#d2aa9b', hair: '#705e67', basket: [12, 29], payment: 'cash',
    interests: ['Frozen'], budget: 2550, limit: 1.23, greeting: '“A few things from the freezer will make dinner easier.”' },
  { name: 'Nia', category: 'Snacks', coat: '#eea78e', skin: '#9b6456', hair: '#55444b', basket: [23, 24], payment: 'card',
    interests: ['Snacks'], budget: 1550, limit: 1.2, greeting: '“I’m looking for something to share on the train.”' },
  { name: 'Omar', category: 'Household', coat: '#94b6a4', skin: '#ac7b5f', hair: '#55505d', basket: [27, 28], payment: 'cash',
    interests: ['Household'], budget: 1700, limit: 1.18, greeting: '“I’m here to pick up a few things for the kitchen.”' },
  { name: 'Lina', coat: '#d693b5', skin: '#dca384', hair: '#6a5269', basket: [7, 0], payment: 'card',
    interests: ['Produce'], budget: 1250, limit: 1.21, greeting: '“I saw the flowers from the street and thought I’d stop in.”' },
  { name: 'Ira', coat: '#8aa797', skin: '#ad7964', hair: '#51404b', basket: [2, 7, 22], payment: 'cash',
    interests: ['Produce', 'Pantry', 'Bakery'], budget: 1500, limit: 1.10, greeting: '“I’m comparing prices for a simple supper.”' },
  { name: 'Sofi', coat: '#9c9dd2', skin: '#d1a783', hair: '#664c53', basket: [1, 3, 4], payment: 'card',
    interests: ['Bakery', 'Dairy', 'Snacks'], budget: 1950, limit: 1.18, greeting: '“I’ll have a look at what’s on the shelves.”' },
];
const departmentVisitors = [
  ['Produce', 'Hana', [0, 7], '#c2ae7c'],
  ['Bakery', 'Anya', [1, 21], '#c09db7'],
  ['Dairy', 'Kit', [3, 4], '#91b6ce'],
  ['Pantry', 'Remy', [17, 19], '#a8af86'],
  ['Drinks', 'Paz', [8, 10], '#91c4bd'],
  ['Dessert', 'Rue', [11], '#df9fac'],
  ['Frozen', 'Ivo', [12, 29], '#a6afd2'],
  ['Snacks', 'Zia', [23, 24], '#d8ad88'],
  ['Household', 'Nell', [27, 28], '#9cb49c'],
];
for (const [index, [department, name, basket, coat]] of departmentVisitors.entries()) {
  neighbors.push({
    name, department, basket, coat, skin: ['#d2a58c', '#956952', '#b98970'][index % 3],
    hair: ['#514857', '#634c58', '#705955'][index % 3], payment: index % 2 ? 'card' : 'cash',
    interests: [department], budget: 2200, limit: 1.2,
    greeting: `“Someone told me about your ${department.toLowerCase()} section, so I thought I’d stop in.”`,
  });
}
const departmentRanks = [
  { name: 'Getting known', points: 0 },
  { name: 'Recommended', points: 3 },
  { name: 'Neighborhood favorite', points: 7 },
  { name: 'Local landmark', points: 12 },
];
const recipeNeighbors = neighbors.slice(0, 3);
const regularProfiles = {
  Mina: { portrait: 'mina', role: 'Home cook in the red jacket', sprite: 1, day: 2, accent: '#ac4d3b' },
  Ren: { portrait: 'ren', role: 'Pancake club regular', sprite: 8, day: 3, accent: '#a7752f' },
  Jo: { portrait: 'jo', role: 'Community gardener', sprite: 9, day: 4, accent: '#4c7654' },
  Nora: { portrait: 'nora', role: 'Bookbinder with the violet coat', sprite: 10, day: 5, accent: '#79536e' },
  Sam: { portrait: 'sam', role: 'Early-shift radio host', sprite: 11, day: 7, accent: '#4f7387' },
  Tessa: { portrait: 'tessa', role: 'Pantry cook with the silver forelock', sprite: 13, day: 8, accent: '#744b71' },
  Eli: { portrait: 'eli', role: 'Bike courier in the green cap', sprite: 3, day: 8, accent: '#638148' },
  Cleo: { portrait: 'cleo', role: 'Ice-cream enthusiast with the rose apron', sprite: 5, day: 10, accent: '#a05b68' },
  Lina: { portrait: 'lina', role: 'Florist with copper curls', sprite: 14, day: 6, accent: '#ae663a' },
  Sofi: { portrait: 'sofi', role: 'Lantern maker in the rust bandana', sprite: 17, day: 11, accent: '#8e5441' },
};
const regularStories = {
  Mina: [
    { title: 'A note in the bag', text: 'I took the toast to Mrs. Vale upstairs. She sent the plate back with a note saying she used to grow tomatoes on that very balcony.' },
    { title: 'The sunny sill', text: 'Mrs. Vale and I planted two pots of basil today. We put one on her sill and left the other on the landing for whoever needs a handful.' },
    { title: 'An extra place', text: 'We set a table out on the landing last night. Everyone brought a little something. Mrs. Vale said next time we ought to save a chair for you.' },
  ],
  Ren: [
    { title: 'The wonky pancake', text: 'My niece made a pancake shaped like a fish. She is quite sure that makes it better than a round one. I think she might be right.' },
    { title: 'A breakfast club', text: 'She drew an invitation for Saturday pancakes and slipped it under our neighbor’s door. That neighbor brought jam, and now apparently we are a club.' },
    { title: 'One for the shop', text: 'She made you a copy of the club recipe. The only instruction she insisted on adding was to make the first pancake a funny shape.' },
  ],
  Jo: [
    { title: 'Room in the garden', text: 'The garden still has one spare little bed. We decided to fill it with things anyone can pick on the way home.' },
    { title: 'The painted sign', text: 'Someone painted a sign for the spare bed. It says “Take a little, leave a little.” There are three different spellings of basil underneath.' },
    { title: 'The first basket', text: 'We left our first basket of herbs by the shop door. By lunchtime it was empty, and someone had tucked a thank-you note under it.' },
  ],
  Nora: [
    {title: 'A book that won’t shut', text: 'Someone returned a cookbook with so many recipes tucked inside that I had to mend its spine. I left every slip of paper where I found it.'},
    {title: 'An extra margin', text: 'I made a blank book for the lending shelf. The first page is for recipes. The last page is for what went wrong.'},
  ],
  Sam: [
    {title: 'Before the weather', text: 'I read the weather at six. One listener called to ask whether the bread would be warm by the time I signed off.'},
    {title: 'A request for quiet', text: 'A baker asked me to play something slow while the first loaves came out. We left five whole seconds of silence afterwards.'},
  ],
  Tessa: [
    {title: 'The rainy-day tin', text: 'This tin used to be for biscuits. Now it holds all the recipes my sister wrote on the backs of envelopes.'},
    {title: 'Dinner for two more', text: 'My bean stew always makes too much. I’ve started setting two bowls out before I even know who’s coming.'},
  ],
  Eli: [
    {title: 'The long way home', text: 'I took the river path on my last delivery. The air was cooler there, and for once I could hear my bike instead of traffic.'},
    {title: 'A spare bell', text: 'I fixed up a bike for my cousin. The bell sounds like a teaspoon tapping a glass, so everyone knows when they’re coming.'},
  ],
  Cleo: [
    {title: 'A very small club', text: 'The kids upstairs started an ice-cream club. To join, you have to describe your favorite flavor without saying its name.'},
    {title: 'Two spoons', text: 'I brought two spoons to the meeting and ended up needing six. Next week I’m bringing cups.'},
  ],
  Lina: [
    {title: 'The crooked bouquet', text: 'I keep the stems that lean sideways. They make the arrangements look like something that actually grew.'},
    {title: 'Flowers for somebody', text: 'I left the crooked bouquet on the bench with a note saying it was for whoever needed it. By lunch the jar was empty.'},
  ],
  Sofi: [
    {title: 'Paper moons', text: 'I make the first lantern a little crooked. Then nobody is afraid to start theirs.'},
    {title: 'The last light', text: 'We left one lantern over the bench after everyone went home. I liked thinking someone might still see it on their way back.'},
  ],
};
const storyNeighbors = neighbors.filter(neighbor => regularProfiles[neighbor.name]);
const neighborCelebrations = {
  Mina: {title: 'A place at the table', note: 'Mina brought Mrs. Vale in to meet you. She stayed to tell you which balcony gets the best sun.'},
  Ren: {title: 'A pancake for the window', note: 'Ren’s niece cut a fish-shaped pancake out of felt and asked if it could live in your shop.', gift: 'pancake'},
  Jo: {title: 'A cutting from the garden', note: 'Jo left a sprig of mint in a painted pot. The note said it was the first cutting from the shared garden.', gift: 'mint'},
  Nora: {title: 'The lending book', note: 'Nora brought over a tiny copy of the lending book so people could leave recipes at the shop, too.', gift: 'recipe-book'},
  Sam: {title: 'A dedication on air', note: 'Sam dedicated the first song of the morning to you. A listener wrote in to say they’d heard it on their walk to the shop.'},
  Tessa: {title: 'Two bowls at the counter', note: 'Tessa brought her sister in to meet you. They left a note with the names of everyone who came to supper.'},
  Eli: {title: 'A bell at the door', note: 'Eli and their cousin stopped by together. You heard a familiar little bell before you saw either of them.'},
  Cleo: {title: 'A new club member', note: 'The ice-cream club made you an honorary member. Their thank-you card was signed with six drawings of spoons.'},
  Lina: {title: 'The keeper stems', note: 'Lina picked out three crooked stems and tied them with ribbon for your window.', gift: 'keeper-stems'},
  Sofi: {title: 'A light to keep', note: 'Sofi folded a little moon lantern for your doorway. There’s a crease along one side that she left on purpose.', gift: 'moon-lantern'},
};
const weatherTypes = {
  sunny: { label: 'Sunny', favorites: ['Drinks', 'Produce'], forecast: 'Shoppers may look for cool drinks and fresh produce.' },
  cloudy: { label: 'Overcast', favorites: ['Dairy', 'Snacks'], forecast: 'Shoppers may look for dairy and snacks.' },
  rainy: { label: 'Rainy', favorites: ['Bakery', 'Pantry'], forecast: 'Shoppers may look for bread and pantry staples.' },
};
const weatherCycle = ['sunny', 'rainy', 'cloudy', 'sunny', 'cloudy', 'rainy'];
const flowerVisitor = neighbors.findIndex(neighbor => neighbor.name === 'Lina');
const minimumDisplay = 3;
const staffRoles = {
  cashier: { name: 'Cashier', limit: 2, fees: [1400, 2500, 3800], delays: [4600, 3000, 1600], looks: [
    {look: 'cashier-bob', sprite: 19},
    {look: 'cashier-puff', sprite: 16},
  ] },
  stocker: { name: 'Stocker', limit: 3, fees: [1200, 2200, 3400], speeds: [1.35, 1, .7], looks: [
    {look: 'stocker-cap', sprite: 3},
    {look: 'stocker-bandana', sprite: 17},
    {look: 'stocker-crop', sprite: 18},
  ] },
};
const speedLabels = ['Slow', 'Normal', 'Fast'];
const grocerLooks = [
  { key: 'round-glasses', label: 'Round glasses', sprite: 0 },
  { key: 'short-coils', label: 'Short coils', sprite: 12 },
  { key: 'silver-undercut', label: 'Silver undercut', sprite: 13 },
  { key: 'copper-waves', label: 'Copper waves', sprite: 14 },
  { key: 'tied-braids', label: 'Tied braids', sprite: 15 },
  { key: 'swept-waves', label: 'Swept waves', sprite: 4 },
  { key: 'square-glasses', label: 'Square glasses', sprite: 6 },
  { key: 'layered-bob', label: 'Layered bob', sprite: 5 },
  { key: 'silver-ponytail', label: 'Silver ponytail', sprite: 7 },
];
const shopperSprites = [1, 8, 10, 11, 9, 8, 1, 11, 9, 10, 8, 1];
const spriteColumns = 20;
const guidedHints = [
  ['Your first shift', 'Unpack the crate, stock the shelves, then flip the sign to open. Four neighbors will visit today.'],
  ['Restock between shifts', 'The restock list shows what you can move from the stockroom before placing an order.', 'restock', 'Restock list'],
  ['Meet your regulars', 'Read your neighbors’ recipes and conversations as they get to know the shop.', 'board', 'Noticeboard'],
  ['Look ahead', 'The forecast shows tomorrow’s shoppers and lets you accept a preorder if you want one.', 'forecast', 'Forecast'],
  ['Make the shop your own', 'After closing, browse upgrades or check what your groceries are selling for.', 'upgrades', 'Shop upgrades'],
  ['A neighborhood event', 'The calendar shows which groceries neighbors may be looking for today.', 'calendar', 'Calendar'],
  ['Ask for a hand', 'Hire a stocker or cashier when you’re ready. You can still serve shoppers yourself.', 'staff', 'Staff'],
  ['Help with a community order', 'A group order is optional. Accept it if you can cover the groceries, or leave it for another day.', 'community', 'Community orders'],
  ['Try a new arrangement', 'After closing, open Edit layout to move shelves or decorate the shop.'],
  ['Feature a table', 'A display table unlocks grocery themes and lets you save a layout for later.', 'upgrades', 'Shop upgrades'],
  ['Tomorrow’s lanterns', 'Check the forecast for Mina’s soup preorder ahead of Lantern Evening.', 'forecast', 'Forecast'],
  ['Lantern Evening', 'Leave some tomatoes, basil, and bread for the evening crowd. Mina visits late today.', 'calendar', 'Calendar'],
  ['Pick a specialty', 'Department reputation opens specialties. The ledger shows what you have earned.', 'ledger', 'Shop ledger'],
  ['Two weeks at the shop', 'Keep your usual routine or work toward a weekend stall. Your ledger shows what unlocks it.', 'ledger', 'Shop ledger'],
];
const tutorialPopupDays = new Set([2, 4, 7, 10, 13]);

const shopHelp = {
  till: 'Scan each grocery, bag heavier items first, then take the customer’s cash or card.',
  fixture: 'A refill target remembers the stock you put here. Stockers and Fill from stockroom use it later.',
  restock: 'Displayed goods are already on the floor. Stockroom goods are ready to move. On the way means a stock trip is already queued.',
  forecast: 'Expected demand is based on wish lists and bookings. Customers still check the current price and availability.',
  prices: 'A manual price stays in effect until you switch it back to the market price. High prices can cost you a sale.',
  upgrades: 'Buy upgrades after closing. Your shop reserves money for essential groceries.',
  features: 'Save a display table’s groceries and theme to reuse later. A theme can only be restored when it’s in rotation.',
  staff: 'Cashiers can serve automatically. Stockers refill fixtures using their targets and honor your chosen priorities.',
  market: 'Pack from stockroom inventory. A completed weekend means seeing every visitor and making at least one sale.',
  board: 'Recipes, stories, and letters appear as you get to know your neighbors. Accepted follow-ups are optional.',
  ledger: 'The ledger shows what you’ve unlocked and what will earn your next milestone.',
  farmer: 'Suppliers sell new groceries. Use Restock to move groceries you already own or draft an order for shortages.',
  'supplier-cart': 'Review quantities, prices, and the balance after your order. Stock goes to the stockroom once you place it.',
  stockroom: 'During a shift, pack up to four groceries and bring your basket to a shelf.',
  planner: 'See the next shift’s weather, pickups, and stock gaps in one place.',
  community: 'Accept an optional order, then have the groceries ready when the neighbor arrives.',
  journal: 'Compare the last seven shifts and spot consistently popular groceries.',
  quests: 'Accept one optional quest per week. Completed goals pay automatically.',
  scrapbook: 'Weekly memories, event pages, photos, and frameable venue postcards are collected here.',
  bundles: 'Offer a fixed price for a set of groceries. Shoppers can buy the bundle if the items are in stock.',
  'evening-special': 'Choose a stocked grocery for a 10% discount for evening arrivals.',
  storefront: 'Decorate before opening or after closing. Photo mode keeps a snapshot of the current weather and light.',
  'open-photo': 'Frame a wide shot or close-up and save it in your scrapbook.',
  'feature-stall': 'Give the selected grocery a featured display visitors may notice.',
  'load-stall-setup': 'Replace this counter with your saved arrangement using the groceries available today.',
  'return-stall-slot': 'Return the grocery in the selected slot to the stockroom.',
  'window-view': 'Look outside to see today’s mood and what tomorrow’s weather may bring.',
  'shopper-chat': 'Small talk is optional. Ask for a shopping hint or just say hello.',
};

const honeyId = 6;
const shelfCapacity = 6;
const fixtureCapacity = 5;
const fixturesPerSection = 4;
const maximumAisles = 5;
const maximumFixtureSpots = maximumAisles * fixturesPerSection;
const wingWidth = 62;
const decorNames = {
  plant: 'plant', mat: 'floor mat', sign: 'aisle sign', fern: 'fern', bench: 'bench',
  chalkboard: 'chalkboard', basket: 'wicker basket', lamp: 'lamp', flowers: 'flower tub',
  crates: 'stacked crates', lantern: 'paper lantern', pennants: 'bunting',
  barrel: 'wooden barrel', bouquet: 'wrapped bouquet', umbrella: 'striped parasol',
  boardwalk: 'woven runner',
  herbs: 'Jo’s herb pot',
  pancake: 'Ren’s felt pancake', mint: 'Jo’s mint cutting', 'recipe-book': 'Nora’s recipe book',
  'keeper-stems': 'Lina’s keepsake flowers', 'moon-lantern': 'Sofi’s moon lantern',
};
const celebrationGifts = new Set(Object.values(neighborCelebrations).flatMap(celebration => celebration.gift ?? []));
const storefrontDecor = {
  title: 'Storefront',
  items: ['flowers', 'fern', 'bench', 'chalkboard', 'crates', 'lantern', 'pennants', 'barrel', 'umbrella', 'boardwalk'],
  spots: [
    ['Left window', 19, 52], ['Right window', 81, 52], ['Above the door', 50, 27],
    ['Left of the door', 34, 76], ['Right of the door', 67, 76],
    ['Left sidewalk', 15, 89], ['Right sidewalk', 85, 89], ['Doorstep', 50, 83],
  ],
};
const stallDecor = {
  title: 'Stall decorations',
  items: ['flowers', 'basket', 'chalkboard', 'crates', 'lantern', 'pennants', 'barrel', 'bouquet', 'umbrella', 'boardwalk'],
  spots: [
    ['Left canopy corner', 30, 15], ['Right canopy corner', 70, 15], ['Canopy center', 50, 15],
    ['Left of the stall', 15, 55], ['Right of the stall', 85, 55],
    ['Front left', 15, 78], ['Front right', 85, 78],
    ['Left canopy edge', 18, 25], ['Right canopy edge', 82, 25],
    ['Left support', 24, 39], ['Right support', 76, 39],
    ['Left counter end', 21, 60], ['Right counter end', 79, 60],
    ['Left path edge', 6, 92], ['Right path edge', 94, 92],
  ],
};
const stallFeatureSpots = [['Left', 29], ['Center', 50], ['Right', 71]];
const fixtureTypes = {
  shelf: 'Shelf',
  table: 'Display table',
  fridge: 'Fridge',
  freezer: 'Freezer',
  ...Object.fromEntries(shopProjects.map(project => [project.kind, project.name])),
  ...Object.fromEntries(bakeryFurniture.map(fixture => [fixture.kind, fixture.name])),
};
const upgrades = [
  { group: 'Decor', key: 'flowerBox', name: 'Window flower box', price: 2400, description: 'Decorates the entrance and brings in Lina as one extra shopper per day.' },
  { group: 'Decor', key: 'runner', name: 'Lavender runner', price: 1000, description: 'Adds a patterned rug and increases each shopper’s budget by $1.50.' },
  { group: 'Grocery categories', key: 'honeyDisplay', name: 'Local honey', price: 1900, description: 'Unlocks local honey from Farmer Ada.' },
  { group: 'Fixtures', kind: 'shelf', name: 'Additional shelf', price: 1500, description: 'Six spaces for any mix of shelf groceries.' },
  { group: 'Fixtures', kind: 'fridge', name: 'Fridge', price: 2200, description: 'Five spaces for drinks and dairy, with a compartment for ice cream.' },
  { group: 'Fixtures', kind: 'freezer', name: 'Freezer', price: 2600, description: 'Five spaces for frozen chicken, pork, fish, beef, or hot dogs.' },
  ...categoryUnlocks.map(unlock => ({ ...unlock, group: 'Grocery categories', name: unlock.category })),
  ...[1, 2].map((supplier, index) => ({
    group: 'Suppliers', supplier, name: suppliers[supplier].label,
    description: suppliers[supplier].effect, price: [1300, 1700][index],
  })),
  { group: 'Fixtures', kind: 'table', name: 'Display table', price: 750, description: 'Five spaces for shelf groceries. Set a daily feature on this table.' },
  { group: 'Grocery categories', key: 'bakeryExpansion', name: 'Baked section expansion', price: 1600, description: 'Adds pandesal, ensaymada, and ube rolls to the Bakery catalog. Stock them in a bakery nook, on shelves, or on display tables.' },
  ...bakeryFurniture.map(({kind, name, capacity, price, requires, description}) => ({
    group: 'Fixtures', kind, name, price, requires, description: capacity + ' spaces. ' + description,
  })),
  {group: 'Suppliers', supplier: 4, name: suppliers[4].label, price: 1800, requires: 'bakeryExpansion', description: suppliers[4].effect},
  {group: 'Suppliers', supplier: 5, name: suppliers[5].label, price: 1600, requiresCategories: ['Pantry', 'Household'], description: suppliers[5].effect},
  {group: 'Comfort', key: 'coveredBench', name: 'Covered bench', price: 1200,
    description: 'Adds a sheltered seat outside. Some shoppers browse for one extra grocery already on display on rainy days.'},
  {group: 'Comfort', key: 'registerLamp', name: 'Register lamp', price: 900,
    description: 'Adds a warm light by the till. Hired cashiers finish each checkout 20% sooner.'},
  {group: 'Shopfront and service', key: 'windowDisplay', name: 'Window display', price: 850,
    description: 'Shows your featured theme and its groceries in the storefront window.'},
  {group: 'Shopfront and service', key: 'letterBoard', name: 'Community letter board', price: 1000,
    description: 'Adds a letter board to the sales floor and opens an archive of neighbors’ notes.'},
  {group: 'Shopfront and service', key: 'preparedPickup', name: 'Prepared pickup shelf', price: 1500,
    description: 'Lets booked orders that are fully stocked in the stockroom go straight to the express counter.'},
  ...floorFinishes.slice(1).map(finish => ({...finish, group: 'Floor finishes', finish: finish.key})),
];
const denominations = [200, 100, 50, 25, 10, 5, 1];
const launchOptions = new URLSearchParams(location.search);
const saveProfile = launchOptions.get('save');
const showcaseProfile = ['stocked', 'stockroom', 'market'].includes(saveProfile);
const requestedSlot = launchOptions.get('slot');
const slotSelected = /^[123]$/.test(requestedSlot ?? '');
const slotNumber = slotSelected ? Number(requestedSlot) : 1;
const baseSaveKey = 'clementine-corner-save-v1';
const slotSaveKey = slot => slot === 1 ? baseSaveKey : baseSaveKey + '-slot-' + slot;
const saveKey = showcaseProfile ? baseSaveKey + '-' + saveProfile : slotSaveKey(slotNumber);
const launchSave = readSave(saveKey);
const atTitle = (!slotSelected && !showcaseProfile) || launchSave.status === 'invalid';
let lastSaveSource = launchSave.raw;
const displayKey = 'clementine-corner-display-v1';
const firstShift = {
  day: 1, wallet: 1200, phase: 'prep',
  savedAt: 0, waitingAtSave: 0,
  grocerLook: grocerLooks[0].key,
  fixtures: [{ kind: 'shelf', items: [0, 1, 3] }, { kind: 'shelf', items: [4] }],
  delivery: products.map((_, id) => [3, 3, 4, 3, 3, 4][id] ?? 0), unpacked: false, served: 0,
  scanned: [], bagged: [], change: 0, earnings: 0, recipes: [], flowerBox: false,
  runner: false, honeyDisplay: false, orders: null, picked: [], visitors: null,
  categories: starterCategories, supplierAccess: starterSuppliers, latestCategory: null,
  retailPrices: null, demand: [], unmet: [], nextDemand: [], nextUnmet: [], supplierPurchases: [], missed: 0,
  preorders: [], staff: [], stockJobs: [], nextJob: 1, autoCashier: true,
  manualPrices: [], costLots: null, productSales: [], priceChecks: [], pricePasses: [], priceWalkouts: 0,
  storyProgress: {},
  storyLastDay: {},
  shopperTastes: {},
  shopSuggestions: {},
  guidedStart: false,
  storeName: null,
  storeSignStyle: 'wood',
  floorFinish: 'classic',
  ownedFloors: ['classic'],
  catalogNoticeDay: 0,
  playerStock: [],
  guideHidden: false,
  tutorialPopupDay: 0,
  tutorialStocked: false,
  tutorialVisits: {},
  shiftElapsed: 0,
  shiftPeriod: 18000,
  lanternSoup: null,
  shopperMemories: {},
  recentShopperRemarks: [],
  neighborLetters: [],
  floorDecor: {},
  storefrontDecor: {},
  marketDecor: {},
  stallSetups: {},
  coveredBench: false,
  registerLamp: false,
  registerLampLit: true,
  openedAisles: null,
  departmentPoints: {}, departmentGains: {}, departmentDay: null, marketOpeningPrices: null,
  missedSales: {},
  shiftJournal: [],
  scrapbook: [],
  celebrations: {},
  lastShopBuyer: null,
  postcardDisplays: {register: null, storefront: null},
  communityOrders: [],
  features: [],
  displayPresets: {},
  quietShifts: false,
  windowDisplay: false,
  letterBoard: false,
  preparedPickup: false,
  specialty: 'general',
  bundleOffer: null,
  bundleOrders: [],
  bundlesSold: 0,
  weeklyQuest: null,
  questHistory: [],
  ledger: null,
  pickupSales: [],
  weekend: null,
  venueSales: null,
  venueWeekends: null,
  stallHolds: [],
  followups: [],
  bakeryExpansion: false,
  bakeryMarkdown: false,
  dayOldMarkdown: false,
  dayOldOrders: [],
  bakeryDonation: null,
  bakeryPromos: [],
  bakeryPromoSales: {},
  eveningSpecial: null,
  eveningPrices: [],
  supplierCart: [],
  supplierOrderHistory: [],
  shoplifting: false,
  shopliftAttempt: null,
  shopliftLoss: 0,
  stallUpgrades: {},
};
const entrance = [37, 89];
const stockroomPoint = [18, 82];
const stockerStartPoints = [[10, 74], [18, 78], [26, 74]];
const playerRegisterPoint = [93, 42];
const cashierStations = [[93, 35], [93, 50]];
const queueSpots = [[72, 42], [72, 52], [72, 62], [72, 72], [72, 81], [66, 81], [60, 81], [54, 81], [60, 87], [67, 87], [74, 87], [81, 86], [89, 81]];
const basketRackPoint = [48, 76];
const basketStop = [42, 76];

function legacyFixtures(saved, delivery) {
  const count = 2 + (saved.aisleExpansion ? 4 : 0) + (saved.extraShelf ? 1 : 0);
  const fixtures = Array.from({ length: count }, () => ({ kind: 'shelf', items: [] }));
  const groceryIds = products.flatMap((_, id) => Array((saved.stock[id] ?? 0) + (saved.overflow?.[id] ?? 0)).fill(id));
  const priority = [];
  if (saved.phase === 'open') {
    const start = (saved.day - 1) % recipeNeighbors.length;
    for (let position = saved.served; position < recipeNeighbors.length; position++) {
      const neighbor = recipeNeighbors[(start + position) % recipeNeighbors.length];
      const basket = saved.honeyDisplay && neighbor.name === 'Ren' ? [...neighbor.basket, honeyId] : neighbor.basket;
      for (const id of basket) {
        const index = groceryIds.indexOf(id);
        if (index < 0 || saved.picked?.[position]?.includes(id)) continue;
        priority.push(groceryIds.splice(index, 1)[0]);
      }
    }
  }
  const packed = [...priority, ...groceryIds];
  for (const fixture of fixtures) fixture.items = packed.splice(0, shelfCapacity);
  for (const id of packed) delivery[id]++;
  return fixtures;
}

function readSave(key) {
  let raw;
  try {
    raw = localStorage.getItem(key);
  } catch {
    return {status: 'blocked'};
  }
  if (raw === null) return {status: 'empty', raw};
  try {
    const data = JSON.parse(raw);
    if (Array.isArray(data?.delivery) && Array.isArray(data.recipes) && (Array.isArray(data.fixtures) || Array.isArray(data.stock))) {
      return {status: 'saved', data, raw};
    }
  } catch {
    // Keep unreadable data in its slot.
  }
  return {status: 'invalid', raw};
}

function loadGame() {
  const saved = launchSave.data;
  if (saved) {
    const delivery = products.map((_, id) => saved.delivery[id] ?? 0);
    const migrating = !Array.isArray(saved.fixtures);
    const fixtures = migrating ? legacyFixtures(saved, delivery) : saved.fixtures;
    const legacyOrders = saved.phase === 'open' && migrating ? recipeNeighbors.map(neighbor =>
      saved.honeyDisplay && neighbor.name === 'Ren' ? [...neighbor.basket, honeyId] : [...neighbor.basket]
    ) : null;
    const historicVisitors = saved.phase === 'prep' ? null : recipeNeighbors.map((_, position) =>
      (saved.day - 1 + position) % recipeNeighbors.length
    );
    const visitors = saved.visitors ?? historicVisitors;
    const displayed = new Set(fixtures.flatMap(fixture => fixture.items));
    const inferredCategories = products.flatMap((_, id) => displayed.has(id) || delivery[id] > 0 ? [categoryFor(id)] : []);
    const inferredSuppliers = suppliers.flatMap((_, id) => !starterSuppliers.includes(id) &&
      saved.supplierPurchases?.[id]?.some(quantity => quantity > 0) ? [id] : []);
    return {
      ...firstShift, ...saved,
      shiftElapsed: saved.shiftElapsed ?? (saved.phase === 'open' && visitors?.length ?
        arrivalOffset(Math.min(saved.served ?? 0, visitors.length - 1), visitors.length, firstShift.shiftPeriod) : 0),
      scrapbook: saved.scrapbook ?? (saved.shiftJournal ?? []).filter(shift => shift.event || shift.day % 7 === 6).map(shift => eventMemory(shift)),
      fixtures, delivery, orders: migrating ? legacyOrders : saved.orders,
      visitors, picked: visitors?.map((_, index) => saved.picked?.[index] ?? []) ?? [],
      categories: showcaseProfile ? [...starterCategories, ...categoryUnlocks.map(upgrade => upgrade.category)]
        : saved.categories ?? [...new Set([...starterCategories, ...inferredCategories, ...(saved.honeyDisplay ? ['Pantry'] : [])])],
      supplierAccess: showcaseProfile ? suppliers.map((_, id) => id)
        : saved.supplierAccess ?? [...starterSuppliers, ...inferredSuppliers],
    };
  }
  if (showcaseProfile) return createShowcaseSave(saveProfile !== 'stockroom');
  return {...structuredClone(firstShift), guidedStart: true};
}

function createShowcaseSave(fillDisplays) {
  const save = structuredClone(firstShift);
  Object.assign(save, {
    day: 8, wallet: 50000, unpacked: true, flowerBox: true, runner: true, honeyDisplay: true, bakeryExpansion: true,
    recipes: recipeNeighbors.map(neighbor => neighbor.name), delivery: products.map(() => 4),
    categories: [...starterCategories, ...categoryUnlocks.map(upgrade => upgrade.category)],
    supplierAccess: suppliers.map((_, id) => id),
  });
  save.fixtures = Object.entries({ shelf: 12, fridge: 4, freezer: 4 }).flatMap(([kind, count]) => {
    const catalog = products.flatMap((_, id) => storageFor(id) === kind ? [id] : []);
    return Array.from({ length: count }, (_, index) => ({
      kind,
      items: fillDisplays
        ? Array.from({length: capacityFor(kind)}, (_, slot) => catalog[(index * fixtureCapacity + slot) % catalog.length])
        : [],
    }));
  });
  save.fixtures[11].kind = 'table';
  save.fixtures[11].items.length = Math.min(save.fixtures[11].items.length, fixtureCapacity);
  for (const [index, fixture] of bakeryFurniture.entries()) {
    save.fixtures[9 + index] = {kind: fixture.kind, items: fillDisplays
      ? Array.from({length: fixture.capacity}, (_, slot) => fixture.items[slot % fixture.items.length]) : []};
  }
  if (saveProfile === 'market') {
    save.day = 6;
    save.phase = 'close';
    save.departmentPoints = {Produce: 7};
    save.ledger = {shifts: 8, preorders: 2, community: 3, bundles: 3, featured: 4, seasonal: 3, events: 3, specialty: {Produce: 12}};
  }
  return save;
}

let state = loadGame();
for (const [index, fixture] of state.fixtures.entries()) {
  fixture.targets ??= countItems(fixture.items);
  if (fixture.spot === undefined) fixture.spot = index;
}
state.openedAisles ??= Math.max(1, Math.ceil((1 + Math.max(-1, ...state.fixtures.map(fixture => fixture.spot ?? -1))) / fixturesPerSection));
state.floorDecor = Object.fromEntries(Object.entries(state.floorDecor).map(([key, value]) =>
  typeof value === 'number' ? [value, key] : [key, value]
));
state.costLots ??= initialCostLots();
while (state.costLots.length < products.length) state.costLots.push([]);
state.ledger ??= restoreLedger();
state.venueSales ??= weekendVenues.map((_, index) => state.weekend?.venue === index ? state.weekend.sold : 0);
state.venueWeekends ??= weekendVenues.map((venue, index) =>
  Number(state.weekend?.venue === index && state.weekend.stage === 'done' && state.weekend.visited >= venue.visitors && state.weekend.sold > 0));
let statusMessage = '';
let paymentFeedback = '';
let receiptExpanded = false;
let bundleDraft = null;
let bundleFeedback = '';
let marketTimer;
let marketArrival = null;
let marketWalking = null;
let marketDeparture = null;
let marketFeedback = '';
let photoDraft = null;
let shopperConversation = null;
let previewStallSetup = false;
const stallUndo = [];
const stallPlacementActions = new Set(['pack-stall', 'unpack-stall', 'return-stall-slot', 'swap-stall', 'feature-stall',
  'stall-front-spot', 'stall-decor-place', 'remove-stall-decor', 'load-stall-setup']);
let marketArrangeSlot = null;
let stallDecorSource = null;
const dialogPanels = {};
const dialogTrail = [];
let marketTalkOpen = false;
let storefrontDecorTool = 'flowers';
let stallDecorTool = null;
let checkoutApproach = null;
let paymentStampTimer;
let printTimer;
let dialogView = '';
let dialogTrigger = null;
let cardEntry = '';
let shopMessage = '';
const openSupplierQuotes = new Set();
let currentAisle = 0;
let selectedFixture = 0;
let selectedSupplier = 0;
let supplierCategory = '';
let supplierSort = 'name';
let priceProduct = null;
let priceDraft = '';
let priceError = '';
let storyReader = 0;
let layoutTool = null;
let movingFixture = null;
let layoutFeedback = '';
let moveFeedback = '';
let queuedWalk = null;
let walkTarget = null;
let floorPress = null;
let scanGesture = null;
let scanAnimation = null;
let ignoreScanClick = null;
const layout = document.querySelector('.game');
const startScreen = document.querySelector('#start-screen');
const gameSurface = document.querySelector('#game-surface');
const gameScrim = document.querySelector('#game-scrim');
const shiftAlerts = document.querySelector('#shift-alerts');
const stockingView = document.querySelector('#stocking-view');
const overview = document.querySelector('#overview');
const shelf = document.querySelector('#products');
const aisleControls = document.querySelector('#aisle-controls');
const mapWorld = document.querySelector('#map-world');
const mapViewport = document.querySelector('#map-viewport');
const aisleMap = document.querySelector('#map-controls');
const mapShelves = document.querySelector('#overhead-shelves');
const mapExtensions = document.querySelector('#map-extensions');
const floorDecor = document.querySelector('#floor-decor');
const layoutTools = document.querySelector('#layout-tools');
const editLayout = document.querySelector('#edit-layout');
const storeFixtureButton = document.querySelector('#store-fixture');
const storedFixturesButton = document.querySelector('#stored-fixtures');
const shopperLayer = document.querySelector('#shoppers');
const workerLayer = document.querySelector('#workers');
const activeShoppers = new Map();
const activeStallHolds = new Set();
const departingShoppers = new Set();
const workers = new Map();
let cashierTimer;
const dialog = document.querySelector('#interaction');
const dialogContent = document.querySelector('#interaction-content');
const dialogTitle = document.querySelector('#interaction-title');
const crate = document.querySelector('.crate');
const door = document.querySelector('.door');
const till = document.querySelector('#overview-till');
const queueMarkers = document.querySelector('#queue-markers');
const queueCount = document.querySelector('#queue-count');
const paymentStamp = document.querySelector('#payment-stamp');
const printedReceipt = document.querySelector('#printed-receipt');
const displayPreferences = loadDisplayPreferences();
const announcement = document.querySelector('#announcement');
const findPlayer = document.querySelector('#find-player');
const restockButton = document.querySelector('#restock-button');
const walkMarker = document.querySelector('#walk-target');
const money = cents => (cents < 0 ? '-$' : '$') + (Math.abs(cents) / 100).toFixed(2);

function savedShiftText(data) {
  const day = Number.isSafeInteger(data.day) ? data.day : 1;
  const stage = data.phase === 'open' ? daylightPhase(data.shiftElapsed, data.shiftPeriod)
    : data.phase === 'close' ? 'Shift complete' : 'Preparing';
  const waiting = data.phase === 'open' && data.waitingAtSave > 0 ? ' · ' + data.waitingAtSave +
    (data.waitingAtSave === 1 ? ' shopper waiting' : ' shoppers waiting') : '';
  return 'Day ' + day + ' · ' + stage[0].toUpperCase() + stage.slice(1) + waiting;
}

function renderStartScreen() {
  const slots = [1, 2, 3].map(slot => ({slot, ...readSave(slotSaveKey(slot))}));
  const latest = slots.filter(({status}) => status === 'saved')
    .sort((a, b) => (b.data.savedAt ?? 0) - (a.data.savedAt ?? 0) || (b.data.day ?? 1) - (a.data.day ?? 1))[0];
  const resume = document.querySelector('#resume-shop');
  resume.hidden = !latest;
  resume.innerHTML = latest ? `<a class="resume-shop" href="?slot=${latest.slot}"><strong>${latest.data.phase === 'open' ? 'Continue shift' : 'Continue shop'}</strong>
    <span>${escapeText(typeof latest.data.storeName === 'string' && latest.data.storeName.trim() ? latest.data.storeName : 'Slot ' + latest.slot)} · ${savedShiftText(latest.data)}</span></a>` : '';
  document.querySelector('#save-slots').innerHTML = slots.map(({slot, status, data}) => {
    const look = status === 'saved' ? grocerLooks.find(option => option.key === data.grocerLook) : null;
    const details = status === 'saved'
      ? savedShiftText(data) + ' · ' + money(Number.isFinite(data.wallet) ? data.wallet : firstShift.wallet)
      : {empty: 'New shop', blocked: 'Saving unavailable', invalid: 'Save could not be read'}[status];
    const portrait = look ? `data-look="${look.key}"` : 'data-placeholder';
    const name = status === 'saved' && typeof data.storeName === 'string' ? data.storeName.trim() : '';
    const body = `<span class="portrait save-portrait" ${portrait} aria-hidden="true"></span>
      <span class="save-slot-label"><strong>${name ? escapeText(name) : 'Slot ' + slot}</strong><small>${name ? 'Slot ' + slot + ' · ' : ''}${details}</small></span>`;
    const action = {saved: 'Continue', empty: 'Start', blocked: 'Play'}[status];
    const card = action ? `<a class="save-slot" href="?slot=${slot}">${body}<span class="save-slot-action">${action}</span></a>`
      : `<div class="save-slot unavailable-save">${body}</div>`;
    const tools = [
      status === 'saved' ? ['export', 'Export'] : null,
      status === 'empty' ? ['import', 'Import here'] : null,
      ['saved', 'invalid'].includes(status) ? ['delete', 'Delete'] : null,
    ].filter(Boolean);
    return `<div class="save-entry">${card}${tools.length ? `<div class="save-slot-tools">${tools.map(([kind, label]) =>
      `<button type="button" class="secondary" data-save-action="${kind}" data-slot="${slot}" aria-label="${label} slot ${slot}">${label}</button>`).join('')}</div>` : ''}</div>`;
  }).join('');
  document.querySelector('#demo-saves').innerHTML = [
    ['stocked', 'Fully stocked shop'], ['stockroom', 'Stockroom challenge'], ['market', 'Weekend market demo'],
  ].map(([profile, label]) => readSave(baseSaveKey + '-' + profile).status === 'invalid'
    ? `<span class="demo-unavailable">${label} · Save could not be read</span>`
    : `<a href="?save=${profile}">${label}</a>`).join('');
}

function visitorPlan(day = state.day) {
  if (state.guidedStart && day === 1) return [1, 0, 2, 13];
  const starter = day % 2 ? [0, 1, 2, 3, 12, 13] : [0, 1, 2, 3, 4, 12, 13];
  const start = (day - 1) % starter.length;
  const regularVisitors = [...starter.slice(start), ...starter.slice(0, start)];
  const specialists = neighbors.flatMap((neighbor, index) => neighbor.category && state.categories.includes(neighbor.category) ? [index] : []);
  const newest = specialists.find(index => neighbors[index].category === state.latestCategory);
  const offset = specialists.length ? (day - 1) % specialists.length : 0;
  const rotation = [...specialists.slice(offset), ...specialists.slice(0, offset)].filter(index => index !== newest);
  const visitors = [...regularVisitors, ...(newest === undefined ? rotation : [newest, ...rotation]).slice(0, 3)];
  if (state.flowerBox) visitors.push(flowerVisitor);
  const guests = [...visitors, ...reputationVisitors(day)];
  const projectGuest = projectVisitor(day);
  if (projectGuest >= 0 && !guests.includes(projectGuest)) {
    if (guests.length === queueSpots.length) guests.pop();
    guests.push(projectGuest);
  }
  const lanternGuest = eventFor(day)?.key === 'lantern' ? 0 : null;
  if (!state.quietShifts && lanternGuest === null) return guests;
  const booked = new Set(pickupOrders(day).map(order => order.shopper));
  for (const index of guests) if (activeFollowup(index, day)) booked.add(index);
  if (lanternGuest !== null) booked.add(lanternGuest);
  for (const index of guests) {
    if (state.quietShifts && booked.size >= 4) break;
    booked.add(index);
  }
  const lineup = [...new Set([...guests, ...booked])].filter(index => booked.has(index) && index !== lanternGuest);
  if (lanternGuest !== null) lineup.push(lanternGuest);
  return lineup;
}

function projectVisitor(day) {
  const projects = shopProjects.filter(project => fixtureCount(project.kind) > 0);
  return projects.length ? neighbors.findIndex(neighbor => neighbor.department === projects[(day - 1) % projects.length].category) : -1;
}

function departmentAvailable(category) {
  return products.some((_, id) => categoryFor(id) === category && productAvailable(id));
}

function reputationVisitors(day) {
  const pool = neighbors.flatMap((neighbor, index) => neighbor.department &&
    (state.departmentPoints[neighbor.department] ?? 0) >= departmentRanks[1].points && departmentAvailable(neighbor.department) ? [index] : []);
  const offset = pool.length ? (day - 1) % pool.length : 0;
  const ordered = [...pool.slice(offset), ...pool.slice(0, offset)];
  return ordered.sort((a, b) => state.departmentPoints[neighbors[b].department] - state.departmentPoints[neighbors[a].department]).slice(0, 2);
}

function lineup() {
  return (state.visitors ?? visitorPlan()).map(index => ({
    ...neighbors[index], index, basket: state.orders?.[index] ?? neighbors[index].basket,
  }));
}

function personalityFor(index) {
  return shopperPersonalities[personalityIndex(index)];
}

function personalityIndex(index) {
  return regularPersonalities[index] ?? index % shopperPersonalities.length;
}

function casualRemark(index, seed) {
  const lines = shopperChatter[personalityIndex(index)];
  return lines[marketRoll(state.day, index, seed, lines.length)];
}

function rememberShopper(index, kind, id = null) {
  state.shopperMemories[index] = {kind, id, day: state.day};
}

function rememberedRemark(index) {
  const memory = state.shopperMemories[index];
  if (!memory) return '';
  if (memory.kind === 'recipe') return 'How did the recipe I left on your noticeboard turn out?';
  if (memory.kind === 'recommendation') return 'I’m glad I tried the ' + products[memory.id].name.toLowerCase() + ' you suggested at the market.';
  if (memory.kind === 'followup') return regularFollowups[index].story;
  if (memory.kind === 'lantern-recipe') return 'I wrote down the lantern soup. The trick is to tear the basil right over the pot.';
  if (memory.kind === 'lantern-letter') return 'We left one lantern lit after supper. Mrs. Vale said the landing had never felt so much like home.';
  if (memory.kind === 'event') return {
    pancakes: 'We made a whole stack. The smallest pancakes went first.',
    garden: 'We squeezed another chair in at the potluck. There’s always room.',
    fruit: 'I came home from the swap with a fruit I’d never tried before.',
    soup: 'There was enough soup left to send a bowl home with everyone.',
    lantern: 'The last lantern stayed lit after supper. I could see it all the way down the street.',
  }[eventFor(memory.day).key];
  return 'Thanks for having my order ready last time. It made the trip easy.';
}

function tastingRemark(index) {
  const taste = state.shopperTastes[index];
  if (!taste || taste.day >= state.day || !products[taste.id]) return '';
  const item = products[taste.id].name.toLowerCase();
  return taste.market ? 'I still remember the ' + item + ' you let me try at the market.'
    : 'I’m glad you suggested the ' + item + ' last time. I’d try it again.';
}

function leaveNeighborLetter(index, memory, remark) {
  if (memory.kind === 'lantern-recipe') return;
  const key = memory.kind === 'event' ? eventFor(memory.day).key : memory.kind;
  if (state.neighborLetters.some(letter => letter.index === index && letter.key === key)) return;
  const title = {
    recipe: 'A note tucked into a recipe card', recommendation: 'A note from the market',
    pickup: 'A thank-you for the pickup', followup: 'A little news from the neighborhood',
    'lantern-letter': 'Mina’s letter from Lantern Evening',
  }[memory.kind] ?? eventFor(memory.day).name;
  state.neighborLetters.unshift({index, key, title, remark, day: state.day});
}

function shopperPriceLimit(index, id) {
  return priceStep(products[id].price * (personalityFor(index).cap ?? neighbors[index].limit));
}

function requiredStock() {
  const needed = products.map(() => 0);
  for (const neighbor of recipeNeighbors) {
    for (const id of neighbor.basket) needed[id]++;
  }
  const day = state.phase === 'close' ? state.day + 1 : state.day;
  const order = communityOrder(day);
  if (order?.outcome === 'pending') for (const id of order.items) needed[id]++;
  return needed;
}

function categoryFor(id) {
  return products[id].category ?? baseCategories[id];
}

function priceStep(cents) {
  return Math.max(25, Math.round(cents / 25) * 25);
}

function marketRoll(day, id, channel, range) {
  const roll = Math.imul(day + 15, 1103515245) ^ Math.imul(id + 23, 12345) ^ Math.imul(channel + 9, 2654435761);
  return ((roll ^ (roll >>> 16)) >>> 0) % range;
}

function retailForecast(id) {
  const supply = stockOnShelves(id);
  const pressure = Math.min(.2, (state.demand[id] ?? 0) * .025 + (state.unmet[id] ?? 0) * .045);
  const supplyEffect = supply <= 1 ? .035 : -Math.min(.18, (supply - 1) * .045);
  const daily = (marketRoll(state.day, id, 10, 5) - 2) * .025;
  return priceStep(products[id].price * (1 + pressure + supplyEffect + daily));
}

function retailPrice(id) {
  return state.retailPrices?.[id] ?? products[id].price;
}

function priceForOpening(id) {
  return state.manualPrices[id] ?? retailForecast(id);
}

function initialCostLots() {
  const pending = state.phase === 'open' ? state.picked.flatMap((items, index) =>
    index >= state.served && !state.pickupSales[index] && !shopliftAt(index, 'left') && !shopliftAt(index, 'paid') ? items : []) : [];
  const held = countItems([...pending, ...state.playerStock, ...(state.weekend ? stallStock(state.weekend) : []), ...state.stallHolds.map(hold => hold.id)]);
  return products.map((product, id) => {
    const quantity = stockOnShelves(id) + state.delivery[id] + (held[id] ?? 0);
    return quantity ? [{ quantity, cost: product.cost }] : [];
  });
}

function addPurchaseCost(id, cost) {
  const lots = state.costLots[id];
  const latest = lots.at(-1);
  if (latest?.cost === cost && !latest.dayOld) latest.quantity++;
  else lots.push({ quantity: 1, cost });
}

function consumeUnitCost(id, dayOld) {
  const lots = state.costLots[id];
  const match = dayOld === undefined ? 0 : lots.findIndex(lot => Boolean(lot.dayOld) === dayOld);
  const index = match < 0 ? 0 : match;
  const oldest = lots[index];
  const cost = oldest?.cost ?? products[id].cost;
  if (oldest && --oldest.quantity === 0) lots.splice(index, 1);
  return cost;
}

function recordProductSale(id, price, dayOld) {
  const sale = state.productSales[id] ??= { units: 0, revenue: 0, cost: 0 };
  sale.units++;
  sale.revenue += price;
  sale.cost += consumeUnitCost(id, dayOld);
}

function ageBakedStock() {
  for (const [id, lots] of state.costLots.entries()) {
    if (categoryFor(id) === 'Bakery') for (const lot of lots) lot.dayOld = true;
  }
  for (const hold of state.stallHolds) {
    if (categoryFor(hold.id) === 'Bakery') hold.dayOld = true;
  }
}

function unreservedDayOld(id) {
  const total = state.costLots[id].reduce((count, lot) => count + (lot.dayOld ? lot.quantity : 0), 0);
  if (!total) return 0;
  let held = state.stallHolds.filter(hold => hold.id === id && hold.dayOld).length;
  if (state.phase === 'open') {
    for (const [position, shopper] of state.visitors.entries()) {
      if (position < state.served || state.pickupSales[position] || shopliftAt(position, 'paid') || shopliftAt(position, 'left')) continue;
      if (state.dayOldOrders[shopper]?.items.includes(id)) held++;
    }
  }
  return Math.max(0, total - held);
}

function dayOldOnHand() {
  const packed = state.weekend && ['setup', 'open'].includes(state.weekend.stage) ? countItems(stallStock(state.weekend)) : {};
  return products.flatMap((product, id) => {
    if (categoryFor(id) !== 'Bakery') return [];
    const count = Math.min(Math.max(0, unreservedDayOld(id) - (packed[id] ?? 0)), stockOnShelves(id) + state.delivery[id]);
    return count > 0 ? [{id, count}] : [];
  });
}

function donateDayOld() {
  if (state.phase === 'open' || state.stockJobs.length) return '';
  const eligible = dayOldOnHand();
  const total = eligible.reduce((sum, item) => sum + item.count, 0);
  if (!total) return '';
  for (const {id, count} of eligible) {
    let remaining = count;
    for (const fixture of state.fixtures) {
      while (remaining && fixture.items.includes(id)) {
        fixture.items.splice(fixture.items.lastIndexOf(id), 1);
        remaining--;
      }
    }
    state.delivery[id] -= remaining;
    for (let unit = 0; unit < count; unit++) consumeUnitCost(id, true);
  }
  const donation = state.bakeryDonation?.day === state.day ? state.bakeryDonation : {day: state.day, units: 0, reputation: 0};
  const points = state.departmentPoints.Bakery ?? 0;
  if (!donation.units && points < departmentRanks.at(-1).points) {
    state.departmentPoints.Bakery = points + 1;
    donation.reputation = 1;
  }
  donation.units += total;
  state.bakeryDonation = donation;
  return total + ' day-old ' + (total === 1 ? 'item donated.' : 'items donated.');
}

function shopperBudget(index) {
  return neighbors[index].budget + (marketRoll(state.day, index, 14, 5) - 2) * 50 + (state.runner ? 150 : 0);
}

function morningSpecial(day = state.day) {
  return state.bakeryExpansion ? expandedBakes[(day - 1) % expandedBakes.length] : null;
}

function bakeryDiscount(price, percent) {
  return Math.max(1, Math.floor(price * (100 - percent) / 100));
}

function bakeryPromoForArrival(position) {
  if (!state.bakeryExpansion) return null;
  const morning = position >= 0 && position < 3;
  const late = position >= 0 && position >= state.visitors.length - 2 && state.bakeryMarkdown;
  if (!morning && !late) return null;
  const percent = morning ? 10 : 20;
  const items = morning ? [morningSpecial()] : products.flatMap((_, id) => categoryFor(id) === 'Bakery' ? [id] : []);
  const prices = Object.fromEntries(items.flatMap(id => {
    const base = retailPrice(id);
    const discounted = bakeryDiscount(base, percent);
    return stockOnShelves(id) > 0 && discounted < base ? [[id, discounted]] : [];
  }));
  return Object.keys(prices).length ? {kind: morning ? 'morning' : 'markdown', prices} : null;
}

function bakeryPriority(wishes, index, promo) {
  if (!promo) return wishes;
  const neighbor = neighbors[index];
  const options = Object.keys(promo.prices).map(Number).filter(id =>
    wishes.includes(id) || neighbor.interests.includes('Bakery') || personalityFor(index).seasonal);
  if (!options.length) return wishes;
  const lead = options[marketRoll(state.day, index, 183, options.length)];
  return [lead, ...wishes.filter(id => id !== lead)];
}

function eveningOffer(day, position, total) {
  const special = state.eveningSpecial;
  if (!special || special.day !== day || position < 0 || arrivalPhase(position, total) !== 3) return null;
  return special;
}

function shopWishes(index, day, position, total) {
  const wishes = wishList(index, day);
  const special = eveningOffer(day, position, total);
  if (special && neighbors[index].interests.includes(categoryFor(special.id))) {
    return [special.id, ...wishes.filter(id => id !== special.id)];
  }
  return wishes;
}

function weatherForDay(day) {
  return weatherCycle[(day - 1) % weatherCycle.length];
}

function wishList(index, day = state.day, {atMarket = false} = {}) {
  const neighbor = neighbors[index];
  const list = neighbor.basket.filter(id => catalogAvailable(id, day));
  if (!atMarket && state.guidedStart && day === 1) return list;
  const featured = featureProducts(day).filter(id => !list.includes(id) && neighbor.interests.includes(categoryFor(id)));
  if (featured.length && marketRoll(day, index, 31, 3) !== 0) {
    list.unshift(featured[marketRoll(day, index, 32, featured.length)]);
  }
  const event = eventFor(day);
  const eventItems = event?.items.filter(id => !list.includes(id) && productAvailable(id, day) && neighbor.interests.includes(categoryFor(id)));
  if (eventItems?.length) list.unshift(eventItems[marketRoll(day, index, 43, eventItems.length)]);
  const weatherKey = weatherForDay(day);
  const weather = weatherTypes[weatherKey];
  const weatherChoice = neighbor.interests.find(category => weather.favorites.includes(category));
  const personality = personalityFor(index);
  if (personality.seasonal) {
    const fruit = seasonalProducts.filter(id => !list.includes(id) && stockOnShelves(id) > 0);
    if (fruit.length) list.unshift(fruit[marketRoll(day, index, 68, fruit.length)]);
  }
  for (let offset = 0; offset < personality.extras; offset++) {
    const ordinary = neighbor.interests[(day + offset + index) % neighbor.interests.length];
    const category = offset === 1 && weatherChoice && marketRoll(day, index, 29, 3) === 0 ? weatherChoice : ordinary;
    const choices = products.flatMap((_, id) => categoryFor(id) === category && productAvailable(id, day) && !list.includes(id) ? [id] : []);
    if (choices.length) list.push(choices[marketRoll(day, index, 16 + offset, choices.length)]);
  }
  const project = shopProjects.find(option => option.category === neighbor.department && fixtureCount(option.kind) > 0);
  const projectItems = project?.items.filter(id => productAvailable(id, day) && !list.includes(id));
  if (projectItems?.length) list.unshift(projectItems[marketRoll(day, index, 141, projectItems.length)]);
  if (state.bakeryExpansion && neighbor.interests.includes('Bakery') && marketRoll(day, index, 162, 3) === 0) {
    const bakes = expandedBakes.filter(id => productAvailable(id, day) && !list.includes(id));
    if (bakes.length) list.unshift(bakes[marketRoll(day, index, 163, bakes.length)]);
  }
  if (!atMarket && state.coveredBench && weatherKey === 'rainy' && marketRoll(day, index, 174, 3) === 0) {
    const stocked = products.flatMap((_, id) => neighbor.interests.includes(categoryFor(id)) &&
      !list.includes(id) && productAvailable(id, day) && stockOnShelves(id) > 0 ? [id] : []);
    if (stocked.length) list.push(stocked[marketRoll(day, index, 175, stocked.length)]);
  }
  const followup = activeFollowup(index, day);
  if (followup) return [followup.id, ...list.filter(id => id !== followup.id)];
  return list;
}

function activeFollowup(index, day = state.day) {
  const request = state.followups[index];
  return request?.stage === 'accepted' && request.day <= day ? request : null;
}

function startFollowup(index, id) {
  if (!regularFollowups[index] || state.followups[index]) return '';
  state.followups[index] = {id: id ?? regularFollowups[index].item, day: state.day + 1, stage: 'offered'};
  return neighbors[index].name + ' left a follow-up request on the Noticeboard.';
}

function countItems(items) {
  const counts = {};
  for (const id of items) counts[id] = (counts[id] ?? 0) + 1;
  return counts;
}

function preorderFor(day) {
  return state.preorders.find(order => order.day === day);
}

function communityOrder(day) {
  return state.communityOrders.find(order => order.day === day);
}

function planningDay() {
  return state.phase === 'close' ? state.day + 1 : state.day;
}

function pickupOrders(day) {
  return [communityOrder(day), preorderFor(day)].filter(order => order?.outcome === 'pending');
}

function pickupItems(day, shopper) {
  return pickupOrders(day).find(order => order.shopper === shopper)?.items ?? [];
}

function featuresFor(day) {
  return state.features.filter(feature => feature.day === day);
}

function tableFeatureProducts(feature) {
  const fixture = state.fixtures[feature.fixture];
  if (fixture?.kind !== 'table' || fixture.spot === null) return [];
  return feature.items ?? [...new Set(fixture.items.filter(id => featureThemes[feature.theme].items.includes(id)))];
}

function featureProducts(day) {
  return [...new Set(featuresFor(day).flatMap(tableFeatureProducts))];
}

function seasonalProduct(day) {
  return seasonalProducts[(day - 1) % seasonalProducts.length];
}

function communityRequest(day) {
  return communityRequests[(day - 1) % communityRequests.length];
}

function canEditCommunity(day) {
  const order = communityOrder(day);
  return order?.outcome === 'pending' && (state.phase !== 'open' || !state.orders[order.shopper]);
}

function preorderProposal(day) {
  if (eventFor(day)?.key === 'lantern' && !state.lanternSoup) {
    return {day, shopper: 0, items: [2, 5, 1], outcome: 'pending', story: 'lantern-soup'};
  }
  const shopper = (day - 1) % recipeNeighbors.length;
  const items = state.specialty === 'bakery' ? [1, 21, 3] : recipeNeighbors[shopper].basket.slice(0, 2);
  return { day, shopper, items, outcome: 'pending' };
}

function gameWeek(day) {
  return Math.floor((day - 1) / 7);
}

function restoreLedger() {
  const journal = state.shiftJournal;
  const preorderWins = state.preorders.filter(order => order.outcome === 'fulfilled').length;
  return {
    shifts: journal.length,
    preorders: preorderWins,
    community: journal.filter(shift => shift.community === 'fulfilled').length,
    bundles: journal.reduce((sum, shift) => sum + (shift.bundles ?? 0), 0),
    featured: journal.reduce((sum, shift) => sum + Object.values(shift.feature?.picked ?? {}).reduce((a, b) => a + b, 0), 0),
    events: journal.filter(shift => shift.revenue > 0 && (shift.event || shift.day % 7 === 6)).length,
    seasonal: 0,
    specialty: {},
  };
}

function ledgerLevel() {
  const log = state.ledger;
  if (log.shifts < 3 || !((log.preorders >= 1 && log.bundles >= 1) || (log.featured >= 4 && log.seasonal >= 3))) return 0;
  const reputation = Math.max(0, ...Object.values(state.departmentPoints));
  if (reputation < 7 || !(log.community >= 3 || (log.preorders >= 4 && log.bundles >= 4))) return 1;
  return log.events >= 3 && Object.values(log.specialty).some(units => units >= 12) ? 3 : 2;
}

function eventFor(day) {
  if (day % 28 === 12) return lanternEvening;
  return day % 7 === 6 ? neighborhoodEvents[gameWeek(day) % neighborhoodEvents.length] : null;
}

function weeklyQuestFor(day) {
  return weeklyQuests[gameWeek(day) % weeklyQuests.length];
}

function currentQuestProgress() {
  return state.weeklyQuest?.week === gameWeek(state.day) ? state.weeklyQuest : null;
}

function archiveWeeklyQuest(nextDay) {
  const progress = state.weeklyQuest;
  if (!progress || progress.week >= gameWeek(nextDay)) return false;
  if (!state.questHistory.some(entry => entry.week === progress.week)) state.questHistory.push({...progress});
  state.weeklyQuest = null;
  return true;
}

function weeklyQuestsUnlocked() {
  return !state.guidedStart || planningDay() >= 6;
}

function renderQuestTracker() {
  const tracker = document.querySelector('#active-quest');
  const progress = currentQuestProgress();
  tracker.hidden = !progress;
  if (!progress) return;
  const quest = weeklyQuestFor(state.day);
  tracker.querySelector('strong').textContent = quest.name;
  tracker.querySelector('small').textContent = progress.paid ? 'Complete' : `${quest.description} · ${progress.count}/${quest.goal}`;
  tracker.querySelector('progress').max = quest.goal;
  tracker.querySelector('progress').value = progress.count;
}

function advanceWeeklyQuest(neighbor, communityFulfilled) {
  const progress = currentQuestProgress();
  if (!progress || progress.paid) return '';
  const quest = weeklyQuestFor(state.day);
  const added = quest.kind === 'community' ? Number(communityFulfilled) : quest.kind === 'bundle'
    ? Number(Boolean(state.bundleOrders[neighbor.index]))
    : neighbor.basket.filter(id => quest.kind === 'breakfast' ? ['Bakery', 'Dairy'].includes(categoryFor(id)) : categoryFor(id) === quest.kind).length;
  progress.count = Math.min(quest.goal, progress.count + added);
  if (progress.count < quest.goal) return '';
  progress.paid = true;
  state.wallet += quest.reward;
  return quest.name + ' complete. ' + money(quest.reward) + ' earned.';
}

function bundleForShopper(index, available, wishes, budget, priceFor = retailPrice) {
  const offer = state.bundleOffer;
  const personality = personalityFor(index);
  if (!offer || offer.price > budget || !offer.items.some(id => wishes.includes(id)) ||
      offer.items.length > (personality.limit ?? 4) || !offer.items.every(id => available[id] > 0) ||
      (!personality.deal && marketRoll(state.day, index, 46, 4) === 0)) return null;
  const subtotal = offer.items.reduce((sum, id) => sum + priceFor(id), 0);
  if (offer.price >= subtotal) return null;
  let charged = 0;
  let base = 0;
  const prices = Object.fromEntries(offer.items.map(id => {
    base += priceFor(id);
    const runningTotal = Math.floor(offer.price * base / subtotal);
    const price = runningTotal - charged;
    charged = runningTotal;
    return [id, price];
  }));
  if (offer.items.some(id => prices[id] > shopperPriceLimit(index, id))) return null;
  return {name: offer.name, prices, savings: subtotal - offer.price, total: offer.price};
}

function regularReservations(index) {
  const available = products.map((_, id) => stockOnShelves(id));
  state.visitors.forEach((visitor, position) => {
    for (const id of state.orders[visitor] ?? []) {
      if (!state.picked[position].includes(id)) available[id]--;
    }
  });
  const pickups = pickupOrders(state.day);
  for (const preorder of pickups) {
    if (preorder.shopper !== index && !state.orders[preorder.shopper]) {
      for (const id of preorder.items) available[id]--;
    }
  }
  for (const shopper of state.visitors) {
    if (shopper === index || state.orders[shopper]) continue;
    const request = activeFollowup(shopper);
    if (request && !pickups.some(order => order.shopper === shopper && order.items.includes(request.id))) available[request.id]--;
  }
  return available;
}

function planArrivingOrder(index) {
  if (state.orders[index]) return state.orders[index];
  const available = regularReservations(index);
  const neighbor = neighbors[index];
  const position = state.visitors.indexOf(index);
  const promo = bakeryPromoForArrival(position);
  if (promo) state.bakeryPromos[index] = promo;
  const special = eveningOffer(state.day, position, state.visitors.length);
  if (special && available[special.id] > 0) {
    state.eveningPrices[index] = {id: special.id, price: bakeryDiscount(retailPrice(special.id), 10)};
  }
  const preorder = pickupOrders(state.day).find(order => order.shopper === index);
  const fromStockroom = state.preparedPickup && ledgerLevel() >= 2 && preorder &&
    Object.entries(countItems(preorder.items)).every(([id, units]) => availableRoomStock(Number(id)) >= units);
  const older = new Set(products.flatMap((_, id) => categoryFor(id) === 'Bakery' && unreservedDayOld(id) > 0 &&
    (available[id] > 0 || (fromStockroom && preorder.items.includes(id))) ? [id] : []));
  const oldPrice = id => state.dayOldMarkdown && older.has(id) ? bakeryDiscount(retailPrice(id), 25) : retailPrice(id);
  const priceFor = id => Math.min(oldPrice(id), promo?.prices[id] ?? retailPrice(id), eveningPrice(index, id));
  const subtotal = items => items.reduce((sum, id) => sum + priceFor(id), 0);
  const hasOrder = Boolean(preorder);
  const budgetAtEntry = shopperBudget(index) + (preorder && preorder === communityOrder(state.day) ? 900 : 0);
  const limitFor = id => shopperPriceLimit(index, id);
  const acceptable = (id, budget) => priceFor(id) <= budget && priceFor(id) <= limitFor(id);
  const reserved = hasOrder && subtotal(preorder.items) <= budgetAtEntry &&
    preorder.items.every(id => (fromStockroom || available[id] > 0) && acceptable(id, budgetAtEntry)) ? preorder.items : [];
  if (hasOrder && !reserved.length) preorder.outcome = 'missed';
  const wishes = bakeryPriority(shopWishes(index, state.day, position, state.visitors.length), index, promo);
  const bundle = !hasOrder ? bundleForShopper(index, available, wishes, budgetAtEntry, priceFor) : null;
  const express = reserved.length && ledgerLevel() >= 2;
  const basket = bundle ? [...state.bundleOffer.items] : [...reserved];
  if (bundle) state.bundleOrders[index] = bundle;
  let budget = budgetAtEntry - (bundle?.total ?? subtotal(basket));
  const followup = activeFollowup(index);
  if (express && followup && !basket.includes(followup.id) && available[followup.id] > 0 && acceptable(followup.id, budget)) {
    basket.push(followup.id);
    budget -= priceFor(followup.id);
  }
  const rejected = [];
  for (const id of basket) available[id]--;

  for (const id of bundle ? basket : preorder?.items ?? []) {
    if (!wishes.includes(id)) state.nextDemand[id] = (state.nextDemand[id] ?? 0) + 1;
  }
  for (const id of wishes) {
    state.nextDemand[id] = (state.nextDemand[id] ?? 0) + 1;
    if (express || basket.includes(id) || basket.length >= (personalityFor(index).limit ?? 4)) continue;
    const price = priceFor(id);
    if (available[id] <= 0) {
      state.nextUnmet[id] = (state.nextUnmet[id] ?? 0) + 1;
      recordMissedSale(state.delivery[id] > 0 ? 'stockroom' : 'empty', id);
    } else if (!acceptable(id, budget)) {
      const fixture = state.fixtures.findIndex(shelf => shelf.items.includes(id));
      const reason = price > limitFor(id) ? 'price' : 'budget';
      rejected.push({id, fixture, reason, price});
      state.pricePasses[id] = (state.pricePasses[id] ?? 0) + 1;
      recordMissedSale(reason, id);
    } else {
      basket.push(id);
      available[id]--;
      budget -= price;
    }
  }
  state.priceChecks[index] = rejected;
  const items = basket.filter(id => older.has(id));
  state.dayOldOrders[index] = {
    items, prices: Object.fromEntries(items.filter(id => oldPrice(id) < retailPrice(id)).map(id => [id, oldPrice(id)])),
  };
  state.orders[index] = basket;
  if (express && fromStockroom) {
    for (const id of reserved) state.delivery[id]--;
    state.picked[state.visitors.indexOf(index)].push(...reserved);
    preorder.prepared = true;
  }
  saveGame();
  return basket;
}

function recordMissedSale(reason, product) {
  const counts = state.missedSales[reason] ??= {};
  counts[product] = (counts[product] ?? 0) + 1;
}

function missingStock() {
  return requiredStock().flatMap((count, id) => stockOnShelves(id) < count ? [id] : []);
}

function stockShortfall(id, needed) {
  return Math.max(0, needed[id] - stockOnShelves(id) - state.delivery[id]);
}

function supplierOffer(id, supplierIndex, day = state.day) {
  const supplier = suppliers[supplierIndex];
  if (!supplier || !catalogAvailable(id, day) || !state.supplierAccess.includes(supplierIndex) || (supplier.items && !supplier.items.includes(id))) return null;
  const category = categoryFor(id);
  if (supplier.categories && !supplier.categories.includes(category)) return null;
  const seasonal = products[id].seasonal;
  if (seasonal && (supplierIndex !== seasonalSupplier || id !== seasonalProduct(day))) return null;
  const preferred = supplier.bonus.includes(category);
  const supply = seasonal ? (state.specialty === 'produce' ? 3 : 2) * seasonalCrateSize
    : supplier.steadyStock ?? (2 + marketRoll(day, id, supplierIndex, 7) + (preferred ? supplier.units : 0));
  const purchased = day === state.day ? (state.supplierPurchases[supplierIndex]?.[id] ?? 0) : 0;
  const demand = day > state.day && state.nextDemand.length ? state.nextDemand : state.demand;
  const unmet = day > state.day && state.nextUnmet.length ? state.nextUnmet : state.unmet;
  const pressure = Math.min(.3, (demand[id] ?? 0) * .035 + (unmet[id] ?? 0) * .06);
  const fluctuation = (marketRoll(day, id, supplierIndex + 5, 9) - 4) * .07;
  const scarcity = (5 - supply) * .035;
  const factor = supplier.steadyStock ? supplier.factor
    : supplier.factor + fluctuation + scarcity + pressure - (preferred ? supplier.discount : 0);
  const cost = priceStep(products[id].cost * factor);
  return {units: Math.max(0, supply - purchased), cost: state.specialty === 'dairy' && category === 'Dairy' ? Math.round(cost * .88) : cost};
}

function supplierOptions(id, day = state.day) {
  if (products[id].seasonal) return [];
  return suppliers.flatMap((_, index) => {
    const offer = supplierOffer(id, index, day);
    return offer?.units ? [{ ...offer, index }] : [];
  }).sort((a, b) => a.cost - b.cost);
}

function seasonalCrateOffer(day = state.day) {
  const id = seasonalProduct(day);
  const offer = supplierOffer(id, seasonalSupplier, day);
  return offer ? {id, crates: Math.floor(offer.units / seasonalCrateSize), cost: offer.cost * seasonalCrateSize} : null;
}

function canBuySeasonalCrate(offer) {
  return state.phase !== 'open' && offer?.crates > 0 && productAvailable(offer.id) &&
    state.wallet >= offer.cost && (stockShortfall(offer.id, requiredStock()) > 0 || state.wallet - offer.cost >= restockReserve());
}

function restockReserve() {
  const needed = requiredStock();
  return products.reduce((total, product, id) => {
    const missing = stockShortfall(id, needed);
    return missing && productAvailable(id) ? total + missing * (supplierOptions(id)[0]?.cost ?? product.cost) : total;
  }, 0);
}

function storageFor(id) {
  return products[id]?.storage ?? 'shelf';
}

function canDisplay(kind, id) {
  const storage = storageFor(id);
  if (kind === storage || kind === 'table' && storage === 'shelf') return true;
  if (kind === 'cold-wall') return storage === 'fridge';
  const bakeryFixture = bakeryFurniture.find(fixture => fixture.kind === kind);
  if (bakeryFixture) return bakeryFixture.items.includes(id);
  const project = shopProjects.find(option => option.kind === kind);
  return Boolean(project && products[id] && storage === 'shelf' && project.category === categoryFor(id));
}

function capacityFor(kind) {
  if (kind === 'shelf') return shelfCapacity;
  return bakeryFurniture.find(fixture => fixture.kind === kind)?.capacity ??
    shopProjects.find(project => project.kind === kind)?.capacity ?? fixtureCapacity;
}

function fixtureCount(kind) {
  return state.fixtures.filter(fixture => fixture.spot !== null && (kind === undefined || fixture.kind === kind)).length;
}

function catalogAvailable(id, day = state.day) {
  if (!products[id]) return false;
  if (!state.guidedStart || id < 6) return true;
  const release = catalogReleases.find(entry => entry.items.includes(id));
  return !release || day >= release.day;
}

function storeUnreleasedDisplays() {
  if (!state.guidedStart || state.phase !== 'prep') return false;
  let moved = false;
  for (const fixture of state.fixtures) {
    fixture.items = fixture.items.filter(id => {
      if (catalogAvailable(id)) return true;
      state.delivery[id]++;
      moved = true;
      return false;
    });
  }
  return moved;
}

function productAvailable(id, day = state.day) {
  return catalogAvailable(id, day) && state.categories.includes(categoryFor(id)) &&
    (id !== honeyId || state.honeyDisplay) &&
    (!products[id].bakeryExpansion || state.bakeryExpansion) &&
    (!products[id].seasonal || id === seasonalProduct(day) || state.delivery[id] > 0 || stockOnShelves(id) > 0 || state.playerStock.includes(id)) &&
    state.fixtures.some(fixture => fixture.spot !== null && canDisplay(fixture.kind, id));
}

function canBuyStock(id, supplier = selectedSupplier, reserve = restockReserve()) {
  if (!productAvailable(id) || products[id].seasonal || state.phase === 'open') return false;
  const needed = requiredStock();
  const offer = supplierOffer(id, supplier);
  return offer?.units > 0 && state.wallet >= offer.cost &&
    (stockShortfall(id, needed) > 0 || state.wallet - offer.cost >= reserve);
}

function supplierCartId(supplier, id) {
  return supplier * products.length + id;
}

function supplierCartQuote(supplier, id) {
  if (!productAvailable(id)) return null;
  const offer = supplierOffer(id, supplier);
  if (!offer) return null;
  const pack = products[id].seasonal ? seasonalCrateSize : 1;
  return {pack, price: offer.cost * pack, available: Math.floor(offer.units / pack)};
}

function supplierCartLines() {
  return state.supplierCart.map(line => ({
    ...line, key: supplierCartId(line.supplier, line.id), quote: supplierCartQuote(line.supplier, line.id),
  }));
}

function supplierCartReview(lines = supplierCartLines()) {
  const total = lines.reduce((sum, line) => sum + line.quantity * (line.quote?.price ?? 0), 0);
  if (!lines.length) return {total, issue: 'Add groceries from the supplier market.'};
  if (lines.some(line => !line.quote || line.quantity > line.quote.available)) {
    return {total, issue: 'Reduce or remove quantities that are unavailable today.'};
  }
  if (state.phase === 'open') return {total, issue: 'Place orders before opening or after closing.'};
  if (total > state.wallet) return {total, issue: 'The order is above your shop balance.'};
  const supplied = {};
  for (const line of lines) supplied[line.id] = (supplied[line.id] ?? 0) + line.quantity * line.quote.pack;
  const needed = requiredStock();
  const optional = Object.entries(supplied).some(([id, units]) => units > stockShortfall(Number(id), needed));
  const reserve = products.reduce((sum, product, id) => {
    const remaining = Math.max(0, stockShortfall(id, needed) - (supplied[id] ?? 0));
    if (!remaining || !productAvailable(id)) return sum;
    const option = supplierOptions(id).find(offer => {
      const line = lines.find(row => row.supplier === offer.index && row.id === id);
      return offer.units > (line ? line.quantity * line.quote.pack : 0);
    });
    return sum + remaining * (option?.cost ?? product.cost);
  }, 0);
  return {total, issue: optional && state.wallet - total < reserve ? 'This order would use funds set aside for essential stock.' : ''};
}

function receiveSupplierStock(supplier, id, units, cost) {
  state.wallet -= units * cost;
  const purchases = state.supplierPurchases[supplier] ??= [];
  purchases[id] = (purchases[id] ?? 0) + units;
  state.delivery[id] += units;
  for (let unit = 0; unit < units; unit++) addPurchaseCost(id, cost);
}

function canUpgrade(upgrade) {
  return upgrade && state.phase === 'close' && !upgradeAtLimit(upgrade) &&
    !upgradeRequirement(upgrade) &&
    state.wallet - upgrade.price >= restockReserve();
}

function upgradeRequirement(upgrade) {
  if (state.guidedStart) {
    const relevant = upgrade.category ? products.flatMap((_, id) => categoryFor(id) === upgrade.category ? [id] : [])
      : upgrade.kind === 'fridge' ? [25] : upgrade.kind === 'freezer' ? [12]
      : upgrade.key === 'bakeryExpansion' ? expandedBakes : upgrade.key === 'honeyDisplay' ? [honeyId] : [];
    if (relevant.length && !relevant.some(id => catalogAvailable(id, planningDay()))) {
      const release = catalogReleases.find(entry => relevant.some(id => entry.items.includes(id)));
      return 'Day ' + release.day;
    }
  }
  if (upgrade.key === 'preparedPickup' && ledgerLevel() < 2) return 'Needs express pickup';
  if (upgrade.key === 'honeyDisplay' && !state.categories.includes('Pantry')) return 'Needs Pantry';
  if (upgrade.requires === 'bakeryExpansion' && !state.bakeryExpansion) return 'Needs baked expansion';
  if (upgrade.requiresCategories && !upgrade.requiresCategories.some(category => state.categories.includes(category))) {
    return 'Needs ' + upgrade.requiresCategories.join(' or ');
  }
  return '';
}

function upgradeAtLimit(upgrade) {
  if (upgrade.finish) return state.ownedFloors.includes(upgrade.finish);
  if (upgrade.kind) return fixtureCount() >= maximumFixtureSpots;
  if (upgrade.category) return state.categories.includes(upgrade.category);
  if (upgrade.supplier !== undefined) return state.supplierAccess.includes(upgrade.supplier);
  return state[upgrade.key];
}

function stockOnShelves(id) {
  return state.fixtures.reduce((total, fixture) => total + fixture.items.filter(item => item === id).length, 0);
}

function totalDisplayedStock() {
  return state.fixtures.reduce((total, fixture) => total + fixture.items.length, 0);
}

function fixtureName(index) {
  const kind = state.fixtures[index].kind;
  const number = state.fixtures.slice(0, index + 1).filter(fixture => fixture.kind === kind).length;
  return fixtureTypes[kind] + ' ' + number;
}

function isStockable(index, id) {
  const fixture = state.fixtures[index];
  return state.phase === 'prep' && state.unpacked && canDisplay(fixture?.kind, id) && fixture.spot !== null &&
    productAvailable(id) && state.delivery[id] > 0 && fixture.items.length < capacityFor(fixture.kind);
}

function sectionCount() {
  return state.openedAisles;
}

function worldWidth() {
  return 100 + (sectionCount() - 1) * wingWidth;
}

function sectionLane(section) {
  return section ? 100 + (section - .5) * wingWidth : 37;
}

function aisleAt(x) {
  return x < 100 ? 0 : 1 + Math.floor((x - 100) / wingWidth);
}

function fixtureSection(index) {
  return Math.floor(state.fixtures[index].spot / fixturesPerSection);
}

function spotLocation(spot) {
  const section = Math.floor(spot / fixturesPerSection);
  const slot = spot % fixturesPerSection;
  return [sectionLane(section) + (slot % 2 ? 15 : -15), slot < 2 ? 34 : 63];
}

function fixtureLocation(index) {
  return spotLocation(state.fixtures[index].spot);
}

function freeFixtureSpot() {
  const occupied = new Set(state.fixtures.map(fixture => fixture.spot));
  let spot = 0;
  while (occupied.has(spot)) spot++;
  return spot;
}

function openAisleFor(spot) {
  state.openedAisles = Math.max(sectionCount(), Math.floor(spot / fixturesPerSection) + 1);
}

function layoutAvailable() {
  return state.phase === 'close' && state.stockJobs.length === 0 && shopFeatureAvailable('edit-layout');
}

function decorationSpots() {
  const extras = [[-24, 48], [24, 48], [19, 21], [-24, 73]];
  const additions = [[0, 52], [10, 14], [0, 68]];
  return Array.from({length: sectionCount()}, (_, section) => {
    const lane = sectionLane(section);
    return [
      { id: section * 2, section, x: lane - 18, y: 20 },
      { id: section * 2 + 1, section, x: lane + 20, y: 82 },
      ...extras.map(([offset, y], index) => ({
        id: 100 + section * extras.length + index, section, x: lane + offset, y,
      })),
      ...additions.map(([offset, y], index) => ({
        id: 200 + section * additions.length + index, section, x: lane + offset, y,
      })),
    ];
  }).flat();
}

function editorHelp() {
  if (layoutFeedback) return layoutFeedback;
  if (layoutTool !== 'fixtures') return 'Tap a marked spot to place the ' + decorNames[layoutTool] + '. Tap it again to remove it.';
  return movingFixture === null ? 'Tap a fixture, then a free spot. Tap another fixture to swap.'
    : state.fixtures[movingFixture].spot === null ? 'Placing ' + fixtureName(movingFixture) + '. Tap a free spot.'
      : 'Moving ' + fixtureName(movingFixture) + '. Tap a free spot, swap, or choose Store selected.';
}

function renderLayoutControls() {
  editLayout.hidden = state.phase !== 'close' || !shopFeatureAvailable('edit-layout');
  editLayout.disabled = !layoutAvailable();
  editLayout.setAttribute('aria-pressed', String(Boolean(layoutTool)));
  editLayout.lastElementChild.textContent = layoutTool ? 'Done editing' : 'Layout';
  layoutTools.hidden = !layoutTool;
  if (layoutTool) {
    document.querySelector('#floor-decor-tools').innerHTML = Object.keys(decorNames)
      .filter(floorDecorationAvailable)
      .map(kind => `<button class="toolbar-button" data-action="layout-tool" data-id="${kind}" aria-pressed="${layoutTool === kind}">${decorNames[kind]}</button>`).join('');
  }
  storeFixtureButton.hidden = storedFixturesButton.hidden = layoutTool !== 'fixtures';
  storeFixtureButton.disabled = movingFixture === null || state.fixtures[movingFixture].spot === null;
  const stored = state.fixtures.length - fixtureCount();
  storedFixturesButton.textContent = stored ? 'Stored fixtures · ' + stored : 'Stored fixtures';
  for (const button of layoutTools.querySelectorAll('[data-action="layout-tool"]')) {
    button.setAttribute('aria-pressed', String(button.dataset.id === layoutTool));
  }
}

function productShape(id) {
  return `<span class="product-shape goods-${id}" style="--goods:${products[id].color}"></span>`;
}

function eventBanner(event) {
  return `<div class="event-banner" data-theme="${event.key}">
    <span class="event-emblem" aria-hidden="true"></span>
    <strong>${event.name}</strong>
  </div>`;
}

function eventPicture(event) {
  return `<div class="event-picture" data-theme="${event.key}" aria-hidden="true">
    ${eventBanner(event)}
    <div class="event-goods">${event.items.map(id => `<span>${productShape(id)}</span>`).join('')}</div>
  </div>`;
}

function arrivalPhase(index, total) {
  if (total < 4) return total <= 1 ? 0 : Math.round(index * 3 / (total - 1));
  return 3 - Math.floor((total - 1 - index) * 4 / total);
}

function arrivalOffset(index, total, period) {
  const phase = arrivalPhase(index, total);
  let first = index;
  while (first > 0 && arrivalPhase(first - 1, total) === phase) first--;
  return phase * period + 700 + (index - first) * 4500;
}

function shopLight() {
  if (state.phase === 'close') return 'night';
  if (state.phase === 'prep') return 'morning';
  return daylightPhase(state.shiftElapsed, state.shiftPeriod);
}

function daylightPhase(elapsed = 0, period = firstShift.shiftPeriod) {
  return ['morning', 'midday', 'afternoon', 'evening'][Math.max(0, Math.min(3, Math.floor((elapsed || 0) / (period || firstShift.shiftPeriod))))];
}
function shopTime() {
  if (state.phase === 'close') return '20:00';
  const phase = Math.min(3, Math.floor(state.shiftElapsed / state.shiftPeriod));
  const starts = [480, 660, 900, 1080, 1200];
  const progress = Math.min(state.shiftElapsed / state.shiftPeriod - phase, 1);
  const minute = starts[phase] + Math.floor((starts[phase + 1] - starts[phase]) * progress / 5) * 5;
  return Math.floor(minute / 60) + ':' + String(minute % 60).padStart(2, '0');
}

function renderEnvironment() {
  const weather = weatherForDay(state.day);
  const light = shopLight();
  stockingView.dataset.weather = overview.dataset.weather = weather;
  stockingView.dataset.light = overview.dataset.light = light;
  const clock = document.querySelector('#shop-time');
  const time = shopTime();
  if (clock.textContent !== time) clock.textContent = time;
  clock.title = light.charAt(0).toUpperCase() + light.slice(1) + ' · The clock pauses while a dialog is open.';
  document.querySelector('#weather-icon').textContent = {sunny: '☀', cloudy: '☁', rainy: '☂'}[weather];
  document.querySelector('#shop-weather').textContent = weatherTypes[weather].label;
  const event = eventFor(state.day);
  for (const room of [stockingView, overview]) {
    if (room.dataset.event === (event?.key ?? '')) continue;
    room.dataset.event = event?.key ?? '';
    room.querySelector('.scene-event').innerHTML = event ? eventBanner(event) : '';
  }
  const rack = document.querySelector('#basket-rack');
  rack.style.setProperty('--rack-x', basketRackPoint[0] + '%');
  rack.style.setProperty('--rack-y', basketRackPoint[1] + '%');
  shopAudio.setWeather(weather);
  shopAudio.setDaylight?.(light);
}

function tickShopClock(elapsed) {
  if (state.phase !== 'open' || document.hidden || dialog.open || layoutTool) return;
  const previous = state.shiftElapsed;
  state.shiftElapsed = Math.min(previous + elapsed, 4 * state.shiftPeriod);
  if (state.shiftElapsed === previous) return;
  renderEnvironment();
  admitDueShoppers();
  if (previous < 3 * state.shiftPeriod && state.shiftElapsed >= 3 * state.shiftPeriod) renderShiftAlerts();
  if (Math.floor(previous / 5000) !== Math.floor(state.shiftElapsed / 5000)) saveGame();
}

function shopFeatureAvailable(action) {
  if (!state.guidedStart) return true;
  const day = state.day + Number(state.phase === 'close');
  const firstDay = {
    restock: 2, farmer: 2, journal: 2, board: 3, neighborhood: 3, forecast: 4, planner: 4,
    'shopper-chat': 2,
    prices: 5, upgrades: 5, storefront: 5, calendar: 6, scrapbook: 6, ledger: 6,
    'evening-special': 5,
    staff: 7, community: 8, 'edit-layout': 9, departments: 9, bundles: 10, specialties: 10, projects: 10,
  }[action];
  if (firstDay) return day >= firstDay;
  if (action === 'features') return fixtureCount('table') > 0;
  if (action === 'bakery') return state.bakeryExpansion;
  if (action === 'market') return ledgerLevel() >= 3;
  return true;
}

function renderShopGuide() {
  const guide = document.querySelector('#shop-guide');
  const hint = state.guidedStart && !state.guideHidden ? guidedHints[state.day - 1] : null;
  guide.hidden = !hint;
  if (!hint) {
    delete layout.dataset.guideStep;
    return;
  }
  const step = openingDaysGuideStep();
  if (step) layout.dataset.guideStep = step[0];
  else delete layout.dataset.guideStep;
  const [title, description, action, label] = step ? step.slice(1) : hint;
  const markup = `<div><strong>${title}</strong><p>${description}</p></div><div class="actions">${action && shopFeatureAvailable(action)
    ? `<button class="secondary" data-action="${action}">${label}</button>` : ''}
    <button class="secondary" data-action="tutorial-note">Guide</button></div>`;
  if (guide.dataset.markup === markup) return;
  guide.dataset.markup = markup;
  guide.innerHTML = markup;
}

function firstShiftGuideStep() {
  if (state.day !== 1) return null;
  if (state.phase === 'close') return ['close', '5 · Close out the day', 'Review your sales, then start Day 2.', 'till', 'Shift summary'];
  if (state.phase === 'open') return ['checkout', '4 · Serve your neighbors', 'Use Checkout when a shopper is ready. Scan their groceries, bag them, then take payment. Four neighbors will visit today.'];
  if (!state.unpacked) return ['unpack', '1 · Unpack the crate', 'Unpack your six starter groceries.', 'unpack', 'Unpack'];
  if (!state.tutorialStocked) return ['stock', '2 · Stock a shelf', 'Tap a shelf and add a grocery. There are already a few items on display if you’d like to open right away.'];
  return ['open', '3 · Open your shop', 'Flip the sign at the door when you’re ready.', 'open', 'Open shop'];
}

function openingDaysGuideStep() {
  if (state.day === 1) return firstShiftGuideStep();
  if (state.day === 2 && state.phase === 'prep') {
    if (!state.tutorialVisits.restock) return ['restock', 'Check what your shelves need', 'Open Restock to see what you can move out of the stockroom and what may run short.', 'restock', 'Restock'];
    if (!state.tutorialVisits.farmer) return ['suppliers', 'Meet your suppliers', 'Compare prices or draft a basket from Restock. You can open the shop whenever you’re ready.', 'farmer', 'Suppliers'];
  }
  if (state.day === 2 && state.phase === 'open' && !state.tutorialVisits['shopper-chat']) {
    return ['greet', 'Say hello to a shopper', 'Tap a shopper’s portrait near Checkout to ask what they came in for. You can do this while they browse.'];
  }
  if (state.day === 3 && !state.tutorialVisits.board) {
    return ['board', 'Read the Noticeboard', 'Look for recipes, requests, and any stories your regulars have shared.', 'board', 'Noticeboard'];
  }
  return null;
}

function tutorialView() {
  const step = openingDaysGuideStep();
  const [title, description, action, label] = step ? step.slice(1) : guidedHints[state.day - 1];
  return `<h2 id="dialog-title">Day ${state.day} guide</h2><p class="note"><strong>${title}</strong><small>${description}</small></p>
    <div class="actions">${action && state.day > 1 && shopFeatureAvailable(action) ? `<button class="secondary" data-action="${action}">${label}</button>` : ''}
    <form method="dialog"><button class="primary">Back to the shop</button></form></div>
    <p class="intro">The guide also appears under the shop floor. You can hide it in Gameplay settings.</p>`;
}

function showTutorialPopup() {
  if (!state.guidedStart || state.guideHidden || state.phase !== 'prep' || dialog.open ||
      !tutorialPopupDays.has(state.day) || state.tutorialPopupDay >= state.day) return;
  state.tutorialPopupDay = state.day;
  showView('tutorial-note', document.querySelector('#shop-guide [data-action="tutorial-note"]'));
  saveGame();
}

function showCatalogUnlock() {
  if (!state.guidedStart || state.phase !== 'prep' || state.catalogNoticeDay >= state.day || dialog.open ||
      !catalogReleases.some(release => release.day === state.day)) return;
  state.catalogNoticeDay = state.day;
  showView('catalog-unlock', door);
  saveGame();
}

function catalogUnlockView() {
  const release = catalogReleases.find(entry => entry.day === state.day);
  return `<h2 id="dialog-title">New groceries · Day ${release.day}</h2>
    <p class="intro">${release.name} have joined the shop catalog.</p>
    <ul class="catalog catalog-reveal">${release.items.map(id => `<li><span class="catalog-icon" aria-hidden="true">${productShape(id)}</span>${products[id].name}</li>`).join('')}</ul>
    ${release.note ? `<p class="note">${release.note}</p>` : ''}
    <form method="dialog"><button class="primary">Got it</button></form>`;
}

function render(refreshDialog = true) {
  shopAudio.setOpen(state.phase === 'open');
  renderEnvironment();
  const sign = document.querySelector('#store-sign');
  document.querySelector('.shop-stage').dataset.floor = state.floorFinish;
  renderQuestTracker();
  sign.dataset.sign = state.storeSignStyle;
  document.querySelector('#store-name').textContent = state.storeName || 'Corner Market';
  for (const button of document.querySelectorAll('.scene-dock button[data-action]')) {
    if (button !== findPlayer && button !== editLayout) button.hidden = !shopFeatureAvailable(button.dataset.action);
  }
  renderRegisterPostcard();
  renderShopGuide();
  document.querySelector('#grocer-portrait').dataset.look = currentGrocerLook().key;
  const opening = state.phase === 'prep';
  const ready = opening && state.unpacked && totalDisplayedStock() >= minimumDisplay;
  const nextView = opening ? stockingView : overview;
  const changedView = nextView.hidden;
  if (changedView) {
    (opening ? overview : stockingView).classList.remove('reveal');
    nextView.classList.add('reveal');
  }
  stockingView.hidden = !opening;
  overview.hidden = opening;
  if (changedView && !opening) mapViewport.scrollLeft = 0;
  document.querySelector('#day').textContent = 'Day ' + state.day;
  const saveBadge = document.querySelector('#save-badge');
  saveBadge.hidden = !showcaseProfile;
  saveBadge.textContent = saveProfile === 'market' ? 'Market demo' : saveProfile === 'stockroom' ? 'Stockroom save' : 'Maxed save';
  document.querySelector('#wallet').textContent = money(state.wallet);
  document.querySelector('#flower-box').hidden = !state.flowerBox;
  document.querySelector('#floor-rug').classList.toggle('upgraded', state.runner);
  const runner = document.querySelector('#overhead-runner');
  runner.hidden = !state.runner;
  runner.classList.toggle('upgraded', state.runner);
  document.querySelector('#overhead-flowers').hidden = !state.flowerBox;
  document.querySelector('#overhead-bench').hidden = !state.coveredBench;
  const registerLamp = document.querySelector('#register-lamp');
  registerLamp.hidden = !state.registerLamp;
  registerLamp.disabled = Boolean(layoutTool);
  registerLamp.setAttribute('aria-pressed', String(state.registerLampLit));
  registerLamp.title = state.registerLampLit ? 'Turn the register lamp off' : 'Turn the register lamp on';
  document.querySelector('#floor-letter-board').hidden = !state.letterBoard;
  const windowDisplay = document.querySelector('#stocking-window-display');
  windowDisplay.hidden = !state.windowDisplay;
  if (state.windowDisplay) windowDisplay.innerHTML = windowDisplayArt();
  mapWorld.style.setProperty('--main-width', mapX(100));
  mapWorld.style.width = worldWidth() + '%';
  mapWorld.classList.toggle('expanded', sectionCount() > 1);
  overview.classList.toggle('layout-editing', Boolean(layoutTool));
  findPlayer.hidden = opening || Boolean(layoutTool);
  document.querySelector('#overview-title').textContent = layoutTool ? 'Edit layout' : 'Shop floor';
  door.classList.toggle('ready', ready);
  door.disabled = !ready;
  document.querySelector('#shop-sign').textContent = ready ? 'Open shop' : 'Closed';
  crate.disabled = !opening || state.unpacked;
  crate.classList.toggle('unpacked', state.unpacked);
  crate.parentElement.classList.toggle('active', !crate.disabled);
  const remaining = state.delivery.reduce((sum, count, id) => sum + (catalogAvailable(id) ? count : 0), 0);
  document.querySelector('#crate-label').textContent = state.unpacked ? remaining + ' in stockroom' : 'Open stockroom crate';
  document.querySelector('#room-stock').textContent = remaining;
  document.querySelector('#phase').textContent = { prep: 'Prep', open: 'Open', close: 'Closed' }[state.phase];
  restockButton.classList.toggle('is-needed', opening && restockReserve() > 0);
  restockButton.hidden = !shopFeatureAvailable('restock');
  renderShelves();
  renderOverviewShelves();
  renderFloorDecor();
  renderLayoutControls();
  renderWalkTarget();
  renderShoppers();
  renderWorkers();
  renderRegister();
  if (dialogView && refreshDialog && !scanGesture && !scanAnimation && !['sound', 'staff', 'store-sign'].includes(dialogView)) renderDialog();
}

function renderRegister() {
  const opening = state.phase === 'prep';
  const shopping = state.phase === 'open';
  const pickupCounter = document.querySelector('#pickup-counter');
  pickupCounter.hidden = opening || ledgerLevel() < 2;
  pickupCounter.classList.toggle('prepared-counter', state.preparedPickup);
  pickupCounter.setAttribute('aria-label', state.preparedPickup ? 'Express counter with prepared pickup shelf' : 'Express pickup counter');
  const customer = shopping && activeShoppers.get(state.served)?.ready ? lineup()[state.served] : null;
  const customerPoint = customer ? activeShoppers.get(state.served).point : null;
  const player = workers.get('player');
  if (player && customerPoint && manualCheckoutOpen()) facePoint(player, customerPoint);
  for (const worker of workers.values()) {
    if (worker.role === 'cashier' && worker.ready) facePoint(worker, [queueSpots[0][0], worker.point[1]]);
  }
  const staffed = state.autoCashier && [...workers.values()].some(worker => worker.role === 'cashier' && worker.ready);
  renderStockBasket();
  till.disabled = Boolean(layoutTool) || opening || (shopping && (!customer || Boolean(checkoutApproach)));
  const checkout = document.querySelector('#quick-checkout');
  checkout.disabled = till.disabled;
  checkout.textContent = customer ? 'Checkout · ' + customer.name : 'Checkout';
  till.setAttribute('aria-label', shopping ? 'Serve customer at the register' : 'Shift summary');
  document.querySelector('#overview-till-label').textContent = customer
    ? 'Serve ' + customer.name : shopping ? 'Register' : 'Shift summary';
  document.querySelector('#objective').textContent = layoutTool ? editorHelp() : opening
    ? !state.unpacked ? 'Tap the crate to unpack your groceries.'
      : totalDisplayedStock() < minimumDisplay ? 'Display at least three groceries before opening. Tap a fixture to stock it.'
        : 'Tap a shelf to stock more, or tap the green sign to open the shop.'
    : [moveFeedback || statusMessage, shopping
      ? checkoutApproach ? 'Taking over at the register.' : customer ? staffed ? 'A cashier can serve ' + customer.name + '. Tap the register to take over.'
        : 'Tap the register to serve ' + customer.name + '.' : 'Shoppers are filling their baskets. Tap the floor to walk.'
      : 'Open the shift summary to see your sales and start tomorrow.'].filter(Boolean).join(' ');
  renderQueue();
  scheduleStallPickups();
  renderShiftAlerts();
  maybeAutoCheckout();
}

function activeShiftAlerts() {
  if (state.phase !== 'open') return [];
  const alerts = [];
  if (state.eveningSpecial?.day === state.day && shopLight() === 'evening') {
    alerts.push({action: 'evening-special', label: 'Evening special · ' + products[state.eveningSpecial.id].name});
  }
  const event = eventFor(state.day);
  if (event) alerts.push({action: 'calendar', label: event.name + ' today'});
  const arrivals = state.visitors.filter(index => state.orders?.[index]).length;
  const promo = arrivals < state.visitors.length ? bakeryPromoForArrival(arrivals) : null;
  if (promo) alerts.push({action: 'bakery', label: promo.kind === 'morning'
    ? 'Morning special · ' + products[morningSpecial()].name : 'Bakery closing markdown'});
  const customer = activeShoppers.get(state.served);
  if (customer?.ready && !customer.departed && lineup()[state.served]?.basket.length) {
    alerts.push({ action: 'alert-register', label: lineup()[state.served].name + ' at the register' });
  }
  const preorder = preorderFor(state.day);
  const position = preorder ? state.visitors.indexOf(preorder.shopper) : -1;
  const preorderShopper = activeShoppers.get(position);
  if (position >= state.served && preorderShopper?.arrived && !preorderShopper.departed) {
    alerts.push({ action: 'alert-shopper', id: position, label: neighbors[preorder.shopper].name + ' arrived for a preorder' });
  }
  const community = communityOrder(state.day);
  const communityPosition = community ? state.visitors.indexOf(community.shopper) : -1;
  const communityShopper = activeShoppers.get(communityPosition);
  if (community?.outcome === 'pending' && communityPosition >= state.served && communityShopper?.arrived && !communityShopper.departed) {
    alerts.push({action: 'alert-shopper', id: communityPosition, label: neighbors[community.shopper].name + ' arrived for a community order'});
  }
  if (state.staff.some(person => person.role === 'stocker')) {
    let shortages = 0;
    for (const [index, fixture] of staffStockOrder()) {
      const stock = countItems(fixture.items);
      const missing = Object.keys(fixture.targets).find(id => state.delivery[id] === 0 && (stock[id] ?? 0) < fixture.targets[id]);
      if (missing === undefined) continue;
      alerts.push({ action: 'alert-fixture', id: index, label: fixtureName(index) + ' needs ' + products[missing].name.toLowerCase() });
      if (++shortages === 2) break;
    }
  }
  return alerts;
}

function renderShiftAlerts() {
  renderShiftControls();
  const alerts = activeShiftAlerts().filter(item => shopFeatureAvailable(item.action));
  const markup = alerts.map(({action, id, label}) =>
    `<button type="button" class="shift-alert" data-action="${action}"${id === undefined ? '' : ' data-id="' + id + '"'}>${label}</button>`
  ).join('');
  shiftAlerts.hidden = !markup;
  if (shiftAlerts.dataset.markup !== markup) {
    shiftAlerts.dataset.markup = markup;
    shiftAlerts.innerHTML = markup;
  }
}

function renderShiftControls() {
  const controls = document.querySelector('#shift-controls');
  const portraits = document.querySelector('#shift-portraits');
  controls.hidden = state.phase !== 'open' || Boolean(layoutTool);
  const shoppers = !controls.hidden && shopFeatureAvailable('shopper-chat') ? [...activeShoppers.values()]
    .filter(shopper => shopper.arrived && !shopper.departed && !shopliftAt(shopper.index, 'leaving'))
    .sort((a, b) => Number(b.ready) - Number(a.ready) || a.index - b.index) : [];
  const markup = shoppers.map(shopper => {
    const name = neighbors[shopper.neighborIndex].name;
    const profile = regularProfiles[name] ?? {sprite: shopperSprite(shopper.neighborIndex), accent: '#a6ac79'};
    return `<button class="secondary shift-portrait" data-action="shopper-chat" data-id="${shopper.index}"
      aria-label="Talk to ${name}${shopper.ready ? ', waiting at checkout' : ''}">${portraitView(profile)}<span>${name}</span></button>`;
  }).join('');
  portraits.hidden = !markup;
  if (portraits.dataset.markup === markup) return;
  portraits.dataset.markup = markup;
  portraits.innerHTML = markup;
}

function fixtureItems(items, capacity = fixtureCapacity) {
  return Array.from({ length: capacity }, (_, index) => items[index] === undefined
    ? '<span class="slot-item empty"></span>'
    : `<span class="slot-item filled" title="${products[items[index]].name}">${productShape(items[index])}</span>`).join('');
}

function fixtureColumns(capacity) {
  return capacity > shelfCapacity ? 4 : capacity;
}

function fixtureStockLabel(items) {
  return Object.entries(countItems(items)).map(([id, count]) => products[id].name + ' ×' + count).join(', ') || 'Empty';
}

function fixtureStockLevel(count, capacity) {
  if (count === 0) return 'empty';
  if (count === capacity) return 'full';
  return count <= Math.ceil(capacity / 3) ? 'low' : 'stocked';
}

function fixtureStockBadge(count, capacity) {
  const level = fixtureStockLevel(count, capacity);
  return `<small class="fixture-stock-badge" data-stock="${level}">${level === 'empty' ? 'Empty' : level === 'low' ? 'Low' : level === 'full' ? 'Full' : count + '/' + capacity}</small>`;
}

function renderShelves() {
  aisleControls.innerHTML = Array.from({ length: sectionCount() }, (_, aisle) =>
    `<button type="button" data-action="aisle" data-id="${aisle}" aria-pressed="${currentAisle === aisle}">Aisle ${aisle + 1}</button>`
  ).join('');
  const fixtures = state.fixtures.map((fixture, index) => ({ ...fixture, index }))
    .filter(({index, spot}) => spot !== null && fixtureSection(index) === currentAisle).sort((a, b) => a.spot - b.spot);
  shelf.innerHTML = fixtures.map(({kind, items, index, refillFirst}) => {
    const featured = featuresFor(planningDay()).some(feature => feature.fixture === index);
    const capacity = capacityFor(kind);
    return `<button class="shelf-slot fixture-${kind}${featured ? ' featured-table' : ''}${refillFirst ? ' priority-fixture' : ''}" data-stock="${fixtureStockLevel(items.length, capacity)}" data-action="fixture" data-id="${index}" aria-label="${fixtureName(index)}, ${items.length} of ${capacity} spaces used, ${fixtureStockLabel(items)}${refillFirst ? ', refill first' : ''}">
      <span class="slot-items" aria-hidden="true">${fixtureItems(items, capacity)}</span>
      <span class="slot-tag"><span>${featured ? '★ ' : ''}${fixtureName(index)}</span>${fixtureStockBadge(items.length, capacity)}</span>
    </button>`;
  }).join('') || '<p class="empty-aisle">No fixtures in this aisle.</p>';
}

function renderOverviewShelves() {
  renderAisleMap();
  mapExtensions.innerHTML = Array.from({ length: sectionCount() - 1 }, (_, wing) =>
    `<div class="map-annex" style="left:${mapX(94 + wing * wingWidth)};width:${mapX(wingWidth + 2)}"><span>Aisle ${wing + 2}</span></div>`
  ).join('');
  const editFixtures = layoutTool === 'fixtures';
  const live = state.phase === 'open';
  const placingStored = movingFixture !== null && state.fixtures[movingFixture].spot === null;
  const fixtures = state.fixtures.map(({kind, items, spot, refillFirst}, index) => {
    if (spot === null) return '';
    const [x, y] = fixtureLocation(index);
    const element = live || editFixtures ? 'button' : 'div';
    const featured = featuresFor(state.day).some(feature => feature.fixture === index);
    const capacity = capacityFor(kind);
    const basketReady = live && state.playerStock.some(id => canQueueStock(index, id, true));
    const label = shopProjects.find(project => project.kind === kind)?.shortName ?? fixtureName(index).replace('Display table', 'Table');
    const action = editFixtures
      ? ` type="button" data-action="layout-fixture" data-id="${index}" aria-pressed="${movingFixture === index}" aria-label="${fixtureName(index)}, Aisle ${fixtureSection(index) + 1}"${placingStored ? ' disabled' : ''}`
      : live ? ` type="button" data-action="fixture" data-id="${index}" aria-label="${basketReady ? 'Stock from your basket in' : 'Inspect'} ${fixtureName(index)}, ${fixtureStockLabel(items)}"` : '';
    return `<${element} class="map-shelf fixture-${kind}${featured ? ' featured-table' : ''}${refillFirst ? ' priority-fixture' : ''}${basketReady ? ' basket-target' : ''}" data-stock="${fixtureStockLevel(items.length, capacity)}" style="--map-x:${x / 100};--y:${y}%"${action}>
      <span class="map-items" style="--fixture-columns:${fixtureColumns(capacity)}" aria-hidden="true">${fixtureItems(items, capacity)}</span>
      <span class="map-tag"><span>${featured ? '★ ' : ''}${label}</span>${fixtureStockBadge(items.length, capacity)}</span>
    </${element}>`;
  }).join('');
  const occupied = new Set(state.fixtures.map(fixture => fixture.spot));
  const markers = editFixtures ? Array.from({length: sectionCount() * fixturesPerSection}, (_, spot) => {
    if (occupied.has(spot)) return '';
    const [x, y] = spotLocation(spot);
    const aisle = Math.floor(spot / fixturesPerSection) + 1;
    const position = spot % fixturesPerSection + 1;
    return `<button class="map-shelf map-layout-spot" type="button" data-action="layout-spot" data-id="${spot}" style="--map-x:${x / 100};--y:${y}%"
        aria-label="Free spot ${position} in Aisle ${aisle}" ${movingFixture === null ? 'disabled' : ''}>Free spot</button>`;
  }).join('') : '';
  mapShelves.innerHTML = fixtures + markers;
}

function renderAisleMap() {
  aisleMap.hidden = sectionCount() < 2;
  if (aisleMap.hidden) return;
  const viewportWidth = mapViewport.clientWidth || 1;
  const viewed = aisleAt((mapViewport.scrollLeft / viewportWidth) * 100 + 50);
  const player = workers.get('player');
  const playerAisle = player ? aisleAt(player.arrivedPoint[0]) : -1;
  const needsStock = Array(sectionCount()).fill(0);
  for (const fixture of state.fixtures) {
    if (fixture.spot === null) continue;
    const stock = countItems(fixture.items);
    if (Object.entries(fixture.targets).some(([id, target]) => (stock[id] ?? 0) < target) ||
        fixture.items.length === 0) needsStock[Math.floor(fixture.spot / fixturesPerSection)]++;
  }
  const markup = needsStock.map((count, index) => {
    const here = index === playerAisle;
    const current = index === viewed;
    const stockLabel = count ? ', ' + count + (count === 1 ? ' fixture needs stock' : ' fixtures need stock') : '';
    return `<button type="button" data-action="camera-aisle" data-id="${index}" aria-current="${current ? 'location' : 'false'}"
      aria-label="Aisle ${index + 1}${here ? ', you are here' : ''}${stockLabel}">
      <span>${index + 1}</span>${here ? '<small class="aisle-you">You</small>' : ''}${count ? '<small class="aisle-low">' + count + '</small>' : ''}</button>`;
  }).join('');
  if (aisleMap.dataset.markup === markup) return;
  const focused = aisleMap.contains?.(document.activeElement) ? document.activeElement.dataset.id : null;
  aisleMap.dataset.markup = markup;
  aisleMap.innerHTML = markup;
  if (focused !== null) aisleMap.querySelector(`[data-id="${focused}"]`)?.focus({preventScroll: true});
}

function renderFloorDecor() {
  const editing = layoutTool && layoutTool !== 'fixtures';
  floorDecor.innerHTML = decorationSpots().map(({id: socket, section, x, y}) => {
    const kind = state.floorDecor[socket];
    if (!kind && !editing) return '';
    const aisle = section + 1;
    const mark = kind ? decorationMark(kind, kind === 'sign' ? 'Aisle ' + aisle : '') : '+';
    const position = `style="--map-x:${x / 100};--y:${y}%"`;
    if (!editing) return `<div class="floor-decoration" role="img" aria-label="${decorNames[kind]}" ${position}>${mark}</div>`;
    const action = kind === layoutTool ? 'Remove ' + decorNames[kind]
      : (kind ? 'Replace with ' : 'Place ') + decorNames[layoutTool];
    return `<button type="button" class="decor-socket" data-action="layout-decor" data-id="${socket}" ${position}
      aria-label="${action} in Aisle ${aisle}">${mark}</button>`;
  }).join('') + Object.entries(state.storefrontDecor).map(([id, kind]) => {
    const x = [23, 45, 37, 30, 51, 16, 68, 37][id];
    if (!x || !Object.hasOwn(decorNames, kind)) return '';
    return `<div class="floor-decoration storefront-overhead" role="img" aria-label="${decorNames[kind]} outside"
      style="--map-x:${x / 100};--y:${Number(id) === 2 ? 88 : 93}%">${decorationMark(kind)}</div>`;
  }).join('');
}

function decorationMark(kind, label = '') {
  return `<span class="decor-mark decor-${kind}" aria-hidden="true">${label}</span>`;
}

function earnedGiftDecorations() {
  return Object.keys(state.celebrations).flatMap(name => neighborCelebrations[name]?.gift ?? []);
}

function floorDecorationAvailable(kind) {
  if (kind === 'herbs') return state.followups[2]?.stage === 'done';
  return Object.hasOwn(decorNames, kind) && (!celebrationGifts.has(kind) || earnedGiftDecorations().includes(kind));
}

function storefrontDecorationAvailable(kind) {
  return storefrontDecor.items.includes(kind) || earnedGiftDecorations().includes(kind);
}

function decorationPalette(area, tool, action) {
  const choices = area === storefrontDecor ? [...area.items, ...earnedGiftDecorations()] : area.items;
  return `<div class="decoration-palette" role="group" aria-label="${area.title} choices">${choices.map(kind =>
    `<button type="button" class="secondary" data-action="${action}" data-id="${kind}" aria-pressed="${kind === tool}">
      <span class="decoration-sample">${decorationMark(kind)}</span>${decorNames[kind]}</button>`
  ).join('')}</div>`;
}

function decorationScene(area, placements, tool, action) {
  return area.spots.map(([name, x, y], index) => {
    const kind = placements[index];
    const mark = kind ? decorationMark(kind) : '+';
    const style = `--decor-x:${x}%;--decor-y:${y}%`;
    if (!tool) return kind ? `<div class="scene-decoration" style="${style}" role="img" aria-label="${decorNames[kind]}, ${name}">${mark}</div>` : '';
    const verb = kind === tool ? 'Remove ' : kind ? 'Replace with ' : 'Place ';
    return `<button type="button" class="scene-decoration decor-socket${kind ? ' occupied' : ''}" style="${style}" data-action="${action}" data-id="${index}"
      aria-label="${verb}${decorNames[tool]}, ${name}" title="${name}">${mark}</button>`;
  }).join('');
}

function windowDisplaySnapshot() {
  const feature = featuresFor(planningDay()).find(entry => state.fixtures[entry.fixture]?.kind === 'table' && state.fixtures[entry.fixture].spot !== null);
  const theme = feature ? featureThemes[feature.theme] : null;
  const groceries = feature ? [...new Set(state.fixtures[feature.fixture].items.filter(id => theme.items.includes(id)))].slice(0, 4) : [];
  return {theme: feature?.theme ?? null, groceries};
}

function windowDisplayArt({theme, groceries} = windowDisplaySnapshot()) {
  return `<div class="window-display-card"><strong>${featureThemes[theme]?.name ?? 'Corner Market'}</strong>
    ${groceries.length ? `<div aria-hidden="true">${groceries.map(id => `<span>${productShape(id)}</span>`).join('')}</div>` : ''}</div>`;
}

function storefrontSnapshot() {
  return {light: shopLight(), weather: weatherForDay(state.day), placements: {...state.storefrontDecor},
    display: state.windowDisplay ? windowDisplaySnapshot() : null, bench: state.coveredBench,
    postcard: state.postcardDisplays.storefront, name: state.storeName || 'Corner Market'};
}

function storefrontScene(photo, tool = null, showSign = false) {
  return `<div class="storefront-scene" data-light="${photo.light}" data-weather="${photo.weather}" aria-label="Shop exterior">
    ${decorationScene(storefrontDecor, photo.placements, tool, 'storefront-place')}
    ${showSign ? `<strong class="photo-shop-sign">${escapeText(photo.name)}</strong>` : ''}
    ${photo.display ? `<div class="storefront-window-display">${windowDisplayArt(photo.display)}</div>` : ''}
    ${photo.bench ? '<div class="comfort-bench storefront-bench" role="img" aria-label="Covered bench"><span></span></div>' : ''}
    ${postcardArt(photo.postcard, 'storefront-postcard')}</div>`;
}

function storefrontView() {
  const editable = state.phase !== 'open';
  const tool = editable ? storefrontDecorTool : null;
  return `<h2 id="dialog-title">Storefront</h2>
    ${storefrontScene(storefrontSnapshot(), tool)}
    <div class="actions"><button class="secondary" data-action="open-photo">Photo mode</button></div>
    ${editable ? `<div class="actions"><button class="secondary" data-action="storefront-decorate" aria-expanded="${Boolean(tool)}">${tool ? 'Done decorating' : 'Decorate storefront'}</button></div>
      ${tool ? `<p class="intro">Choose a decoration and tap a spot. Tap it again to remove it.</p>
        ${decorationPalette(storefrontDecor, tool, 'storefront-tool')}` : ''}`
      : '<p class="intro">Decorate the storefront before opening or after closing.</p>'}`;
}

function placeDecoration(placements, slot, kind, spotName) {
  if (!spotName || !Object.hasOwn(decorNames, kind)) return '';
  const label = decorNames[kind];
  if (placements[slot] === kind) {
    delete placements[slot];
    return 'Removed ' + label + ' from ' + spotName + '.';
  }
  placements[slot] = kind;
  return 'Placed ' + label + ' at ' + spotName + '.';
}

function windowView() {
  const weather = weatherTypes[weatherForDay(state.day)];
  const tomorrow = weatherTypes[weatherForDay(state.day + 1)];
  return `<h2 id="dialog-title">Look outside</h2>
    ${storefrontScene(storefrontSnapshot())}
    <div class="window-forecast"><p class="note"><strong>Now · ${shopTime()} · ${weather.label}</strong><small>${weather.forecast}</small></p>
    <p class="note"><strong>Tomorrow · ${tomorrow.label}</strong><small>${tomorrow.forecast}</small></p></div>
    <div class="actions"><button class="secondary" data-action="storefront">Visit storefront</button></div>`;
}

function shopperChatView() {
  const {index, position, topic, reply: response} = shopperConversation;
  const neighbor = neighbors[index];
  const profile = regularProfiles[neighbor.name];
  const firstWish = wishList(index)[0];
  const item = products[firstWish];
  const shopping = item?.name.toLowerCase();
  const reply = response || (topic === 'groceries' ? shopping ? 'I came in hoping to pick up ' + shopping + '.' : 'I’m just having a look around.'
    : topic === 'hello' ? tastingRemark(index) || casualRemark(index, 101) : '“' + (neighbor.greeting?.replace(/[“”]/g, '') ?? 'Nice to see you.') + '”');
  const shelf = state.fixtures.findIndex(fixture => fixture.spot !== null && fixture.items.includes(firstWish));
  const alternatives = shopAlternatives(activeShoppers.get(position));
  return `<h2 id="dialog-title">Talk to ${neighbor.name}</h2>
    <div class="customer-message conversation-reply" role="status">
      ${profile ? portraitView(profile) : ''}<div><strong>${profile?.role ?? personalityFor(index).name}</strong><p>${escapeText(reply)}</p></div>
    </div>
    <div class="actions"><button class="secondary" data-action="chat-hello" aria-pressed="${topic === 'hello'}">Say hello</button>
      <button class="secondary" data-action="chat-groceries" aria-pressed="${topic === 'groceries'}">Ask what they’re looking for</button>
      ${shelf >= 0 ? `<button class="secondary" data-action="chat-point" data-id="${shelf}">Point out ${fixtureName(shelf)}</button>` : ''}</div>
    ${alternatives.length ? `<div class="actions" aria-label="Suggest a substitute">${alternatives.map(id =>
      `<button class="secondary" data-action="recommend-shop" data-id="${id}">Suggest ${products[id].name} · ${money(salePrice({index}, id))}</button>`).join('')}</div>` : ''}`;
}

function shopAlternatives(shopper) {
  if (!shopper || shopper.collecting || shopper.ready || shopper.departed) return [];
  const index = shopper.neighborIndex;
  const items = state.orders?.[index];
  if (!items || state.shopSuggestions[index] !== undefined || state.bundleOrders[index] ||
      pickupOrders(state.day).some(order => order.shopper === index)) return [];
  const missing = wishList(index).find(id => !items.includes(id) && stockOnShelves(id) === 0);
  if (missing === undefined) return [];
  const available = regularReservations(index);
  const budget = shopperBudget(index) - basketTotal({index, basket: items});
  return products.flatMap((_, id) => available[id] > 0 && !items.includes(id) && categoryFor(id) === categoryFor(missing) &&
    salePrice({index}, id) <= Math.min(budget, shopperPriceLimit(index, id)) ? [id] : []).slice(0, 2);
}
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const wait = duration => new Promise(resolve => setTimeout(resolve, duration));

function registerQueue() {
  return [...activeShoppers.values()].filter(shopper => shopper.index >= state.served && shopper.ready && !shopper.departed);
}

function positionAtTill(index) {
  const waitingAhead = registerQueue().filter(shopper => shopper.index < index).length;
  const reserveFront = index > state.served && !activeShoppers.get(state.served)?.ready;
  return queueSpots[Math.min(queueSpots.length - 1, waitingAhead + Number(reserveFront))];
}

function renderQueue() {
  const visible = state.phase === 'open' && !layoutTool;
  const count = visible ? registerQueue().length : 0;
  queueCount.hidden = !visible;
  queueCount.textContent = count ? count + ' in line' : 'No line';
  const markup = visible ? queueSpots.slice(0, Math.max(4, count + 1)).map(([x, y], index) =>
    `<span class="queue-spot${index === 0 ? ' queue-front' : ''}" style="--x:${mapX(x)};--y:${y}%"></span>`
  ).join('') : '';
  if (queueMarkers.dataset.markup === markup) return;
  queueMarkers.dataset.markup = markup;
  queueMarkers.innerHTML = markup;
}

function mapX(x) {
  return (100 * x / worldWidth()) + '%';
}

function placeShopper(shopper, point, duration) {
  const shifted = shopper.point?.some((coordinate, axis) => coordinate !== point[axis]);
  if (shopper.point) facePoint(shopper, point);
  shopper.point = point;
  if (!duration) shopper.arrivedPoint = point;
  const [x, y] = point;
  shopper.sprite.style.setProperty('--x', mapX(x));
  shopper.sprite.style.setProperty('--y', y + '%');
  if (shifted || !duration) {
    shopper.sprite.style.setProperty('--travel', duration + 'ms');
    clearTimeout(shopper.walkCycleTimer);
    const walking = Boolean(shifted && duration && !motionPreference.matches);
    shopper.sprite.classList.toggle('walking', walking);
    if (walking) {
      shopper.walkCycleTimer = setTimeout(() => shopper.sprite.classList.remove('walking'), duration);
    }
  }
}

function facePoint(actor, [x, y]) {
  const dx = x - actor.point[0];
  const dy = y - actor.point[1];
  if (!dx && !dy) return;
  actor.sprite.dataset.facing = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'west' : 'east') : (dy < 0 ? 'north' : 'south');
}

function shopperIsActive(shopper) {
  return state.phase === 'open' && activeShoppers.get(shopper.index) === shopper;
}

async function walkTo(shopper, point, canWalk = () => shopperIsActive(shopper)) {
  if (!canWalk()) return false;
  const distance = Math.hypot(shopper.point[0] - point[0], shopper.point[1] - point[1]);
  if (distance < 1) return true;
  const pace = personalityFor(shopper.neighborIndex).patience;
  const duration = motionPreference.matches ? 30 : Math.round(Math.max(160, distance * 25) * pace);
  placeShopper(shopper, point, duration);
  shopAudio.steps(duration);
  await wait(duration);
  return canWalk();
}

function scheduleStallPickups() {
  if (state.phase !== 'open') return;
  const due = state.stallHolds.filter(hold => hold.day <= state.day && !activeStallHolds.has(hold));
  for (const [index, hold] of due.entries()) {
    activeStallHolds.add(hold);
    void collectStallHold(hold, 1800 + index * 2200);
  }
}

async function collectStallHold(hold, delay) {
  const day = state.day;
  const canWalk = () => state.day === day && state.phase === 'open' && state.stallHolds.includes(hold);
  let sprite;
  try {
    await wait(delay);
    if (!canWalk()) return;
    const customer = neighbors[hold.shopper];
    sprite = document.createElement('div');
    sprite.className = 'overhead-shopper on-floor' + regularCharacterClass(customer);
    sprite.setAttribute('aria-hidden', 'true');
    sprite.style.setProperty('--sprite-x', spritePosition(shopperSprite(hold.shopper)));
    sprite.innerHTML = floorCharacter(customer.name);
    const shopper = {sprite, neighborIndex: hold.shopper};
    placeShopper(shopper, entrance, 0);
    shopperLayer.append(sprite);
    await wait(35);
    for (const point of [[37, 15], [80, 15], [82, 22]]) {
      if (!await walkTo(shopper, point, canWalk)) return;
    }
    if (!canWalk()) return;
    state.stallHolds = state.stallHolds.filter(entry => entry !== hold);
    state.wallet += hold.price;
    state.earnings += hold.price;
    recordProductSale(hold.id, hold.price, hold.dayOld);
    state.ledger.seasonal += Number(Boolean(products[hold.id].seasonal));
    const quest = advanceWeeklyQuest({basket: [hold.id]}, false);
    const followup = startFollowup(hold.shopper, hold.id);
    rememberShopper(hold.shopper, 'pickup');
    statusMessage = [customer.name + ' picked up ' + products[hold.id].name.toLowerCase() + ' for ' + money(hold.price) + '.', quest, followup].filter(Boolean).join(' ');
    announcement.textContent = statusMessage;
    saveGame();
    render(!manualCheckoutOpen());
    sprite.classList.add('leaving');
    await wait(motionPreference.matches ? 0 : 320);
  } finally {
    sprite?.remove();
    activeStallHolds.delete(hold);
  }
}

function updateBasket(shopper) {
  shopper.sprite.querySelector('.shopper-basket').innerHTML = state.picked[shopper.index].map(productShape).join('');
}

async function transferOnFloor(markup, from, to, kind = '') {
  if (motionPreference.matches) return;
  const item = document.createElement('span');
  item.className = 'floor-transfer' + (kind ? ' ' + kind : '');
  item.innerHTML = markup;
  item.style.setProperty('--from-x', mapX(from[0]));
  item.style.setProperty('--from-y', from[1] + '%');
  item.style.setProperty('--x', mapX(to[0]));
  item.style.setProperty('--y', to[1] + '%');
  shopperLayer.append(item);
  await wait(320);
  item.remove();
}

function fixtureItemPoint(index, slot) {
  const [x, y] = fixtureLocation(index);
  const capacity = capacityFor(state.fixtures[index].kind);
  const columns = fixtureColumns(capacity);
  return [x + (slot % columns - (columns - 1) / 2) * (20 / columns), y - 2 + (capacity > columns ? Math.floor(slot / columns) * 4 - 2 : 0)];
}

function carryPoint(actor) {
  return [actor.point[0] + 1, actor.point[1] + 1];
}

async function collectProduct(shopper, id, index) {
  const [shelfX] = fixtureLocation(index);
  facePoint(shopper, [shelfX, shopper.point[1]]);
  shopper.sprite.classList.toggle('reach-left', shelfX < shopper.point[0]);
  shopper.sprite.classList.add('reaching');
  await wait(motionPreference.matches ? 40 : 260);
  shopper.sprite.classList.remove('reaching', 'reach-left');
  if (!shopperIsActive(shopper)) return false;
  const picked = state.picked[shopper.index];
  const items = state.fixtures[index].items;
  const itemIndex = items.indexOf(id);
  if (picked.includes(id)) return true;
  if (itemIndex < 0) return false;
  items.splice(itemIndex, 1);
  picked.push(id);
  const feature = featuresFor(state.day).find(entry => entry.fixture === index);
  if (feature && tableFeatureProducts(feature).includes(id)) {
    feature.picked[id] = (feature.picked[id] ?? 0) + 1;
  }
  saveGame();
  renderOverviewShelves();
  renderWorkers();
  renderShiftAlerts();
  await transferOnFloor(productShape(id), fixtureItemPoint(index, itemIndex), carryPoint(shopper));
  if (!shopperIsActive(shopper)) return false;
  updateBasket(shopper);
  return true;
}

function shopperSection(shopper) {
  return aisleAt(shopper.point[0]);
}

async function visitFixture(shopper, index) {
  const current = shopperSection(shopper);
  const target = fixtureSection(index);
  const lane = sectionLane(target);
  if (current !== target) {
    if (!await walkTo(shopper, [sectionLane(current), 15])) return false;
    if (!await walkTo(shopper, [lane, 15])) return false;
  }
  const [x, y] = fixtureLocation(index);
  return walkTo(shopper, [lane + (x < lane ? -2 : 2), y]);
}

async function checkShelfPrice(shopper, rejection) {
  if (!await visitFixture(shopper, rejection.fixture)) return false;
  const [shelfX] = fixtureLocation(rejection.fixture);
  facePoint(shopper, [shelfX, shopper.point[1]]);
  const tag = document.createElement('span');
  tag.className = 'shopper-price-check';
  tag.innerHTML = `<strong>${products[rejection.id].name} · ${money(rejection.price ?? salePrice({index: shopper.neighborIndex}, rejection.id))}</strong><small>${rejection.reason === 'budget' ? 'Over budget' : 'Too pricey'}</small>`;
  shopper.sprite.append(tag);
  await wait(motionPreference.matches ? 800 : Math.round(1550 * personalityFor(shopper.neighborIndex).patience));
  tag.remove();
  return shopperIsActive(shopper);
}

function clearShopperChatter(shopper) {
  clearTimeout(shopper.chatterTimer);
  shopper.chatter?.remove();
  shopper.chatter = null;
}

function showShopperChatter(shopper) {
  const index = shopper.neighborIndex;
  const soup = state.lanternSoup;
  if (index === 0 && soup?.day < state.day) {
    if (!soup.recipeDay) {
      soup.recipeDay = state.day;
      state.shopperMemories[index] = {kind: 'lantern-recipe', day: soup.day};
    } else if (soup.recipeDay < state.day && !soup.letterDay) {
      soup.letterDay = state.day;
      state.shopperMemories[index] = {kind: 'lantern-letter', day: soup.recipeDay};
    }
  }
  const memory = state.shopperMemories[index];
  const remark = memory?.day < state.day && (!memory.heard || memory.heard === state.day) ? rememberedRemark(index) : '';
  const taste = state.shopperTastes[index];
  const callback = !remark && !taste?.heard ? tastingRemark(index) : '';
  if (!remark && !callback && marketRoll(state.day, index, 93, 3) !== 0) return;
  const line = remark || callback || casualRemark(index, 94);
  const newLine = !remark || !memory.heard;
  if (callback) taste.heard = true;
  if (newLine) {
    state.recentShopperRemarks = [{index, day: state.day, remark: line}, ...state.recentShopperRemarks].slice(0, 8);
  }
  if (remark && !memory.heard) {
    memory.heard = state.day;
    leaveNeighborLetter(index, memory, remark);
  }
  if (newLine) saveGame();
  clearShopperChatter(shopper);
  const bubble = document.createElement('span');
  bubble.className = 'shopper-chatter';
  bubble.textContent = line;
  shopper.chatter = bubble;
  shopper.sprite.append(bubble);
  shopper.chatterTimer = setTimeout(() => clearShopperChatter(shopper), shopperSpeechTime(line));
}

async function leaveShop(shopper) {
  const section = shopperSection(shopper);
  const points = section > 0 ? [[sectionLane(section), 15], [37, 15], entrance] : [entrance];
  for (const point of points) {
    if (!await walkTo(shopper, point)) return false;
  }
  return true;
}

function shopliftAt(position, status) {
  return state.shopliftAttempt?.position === position && state.shopliftAttempt.status === status;
}

function removeShopliftTarget(shopper) {
  shopper.catchButton?.remove();
  shopper.catchButton = null;
  if (!shopper.sprite.querySelector('.shopper-talk')) shopper.sprite.setAttribute('aria-hidden', 'true');
}

async function interceptableExit(shopper, neighbor) {
  const position = shopper.index;
  const firstEligible = 1 + marketRoll(state.day, 0, 169, 3);
  if (!state.shopliftAttempt && state.shoplifting && position >= firstEligible && !activeFollowup(neighbor.index) &&
      !pickupItems(state.day, neighbor.index).length) {
    state.shopliftAttempt = {position, status: 'leaving'};
    saveGame();
  }
  if (shopliftAt(position, 'leaving')) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'shoplift-target';
    button.dataset.action = 'catch-shopper';
    button.dataset.id = String(position);
    button.setAttribute('aria-label', 'Ask ' + neighbor.name + ' to return to pay');
    shopper.catchButton = button;
    shopper.sprite.setAttribute('aria-hidden', 'false');
    shopper.sprite.append(button);
    const escaping = () => shopperIsActive(shopper) && shopliftAt(position, 'leaving');
    const section = shopperSection(shopper);
    const via = section ? [[sectionLane(section), 15], [37, 15]] : [];
    for (const point of [...via, [37, 72], [37, 81]]) {
      if (!await walkTo(shopper, point, escaping)) break;
    }
    if (escaping()) {
      await wait(motionPreference.matches ? 3400 : 1550);
      if (escaping()) await walkTo(shopper, entrance, escaping);
    }
    removeShopliftTarget(shopper);
    if (!shopperIsActive(shopper)) return true;
    if (escaping()) {
      const taken = state.picked[position];
      state.shopliftAttempt.status = 'left';
      state.shopliftLoss += taken.length;
      for (const id of taken) consumeUnitCost(id, orderedDayOld(neighbor.index, id));
      activeShoppers.delete(position);
      shopper.sprite.classList.add('leaving');
      setTimeout(() => shopper.sprite.remove(), 320);
      statusMessage = [neighbor.name + ' left with ' + taken.length + ' unpaid ' + (taken.length === 1 ? 'item.' : 'items.'), ...advanceDepartures()].join(' ');
      announcement.textContent = statusMessage;
      saveGame();
      render(!manualCheckoutOpen());
      return true;
    }
  }
  if (!shopliftAt(position, 'caught')) return false;
  const section = shopperSection(shopper);
  const path = section ? [[sectionLane(section), 15], [37, 15]] : [[37, 15]];
  for (const point of [...path, [66, 16], [66, 55], [78, 55]]) {
    if (!await walkTo(shopper, point)) return true;
  }
  await wait(750);
  if (!shopperIsActive(shopper) || !shopliftAt(position, 'caught')) return true;
  state.shopliftAttempt.status = 'paid';
  const message = creditShopSale(neighbor);
  const total = basketTotal(neighbor);
  printRegisterReceipt(total, neighbor.basket.length);
  void departWithGroceries(shopper, neighbor.basket);
  statusMessage = ['Payment collected at the register.', message, ...advanceDepartures()].filter(Boolean).join(' ');
  announcement.textContent = statusMessage;
  saveGame();
  render(!manualCheckoutOpen());
  return true;
}

async function shopForBasket(shopper, neighbor, delay) {
  await wait(delay);
  if (!shopperIsActive(shopper)) return;
  neighbor = { ...neighbor, basket: planArrivingOrder(neighbor.index) };
  shopper.arrived = true;
  shopper.sprite.classList.add('on-floor');
  renderShiftAlerts();
  shopAudio.play('door');
  const order = pickupOrders(state.day).find(pickup => pickup.shopper === neighbor.index);
  if (order?.prepared && neighbor.basket.every(id => state.picked[shopper.index].includes(id))) {
    showShopperChatter(shopper);
    await finishExpressPickup(shopper, neighbor);
    return;
  }
  if (!await walkTo(shopper, basketStop)) return;
  facePoint(shopper, basketRackPoint);
  await transferOnFloor('', basketRackPoint, carryPoint(shopper), 'basket-transfer');
  if (!shopperIsActive(shopper)) return;
  shopper.sprite.classList.add('has-basket');
  showShopperChatter(shopper);
  const rejections = (state.priceChecks[neighbor.index] ?? []).filter(({fixture}) =>
    state.fixtures[fixture]?.spot != null).sort((a, b) => state.fixtures[a.fixture].spot - state.fixtures[b.fixture].spot);
  for (const rejection of rejections) {
    if (!await checkShelfPrice(shopper, rejection)) return;
  }
  while (dialogView === 'shopper-chat' && shopperConversation?.position === shopper.index && shopperIsActive(shopper)) {
    await wait(200);
  }
  if (!shopperIsActive(shopper)) return;
  shopper.collecting = true;
  if (!neighbor.basket.length) {
    if (!rejections.length) {
      if (!await walkTo(shopper, [37, 75])) return;
      await wait(motionPreference.matches ? 100 : 650);
    }
    if (!await leaveShop(shopper)) return;
    shopper.ready = true;
    shopper.departed = true;
    shopper.sprite.classList.remove('on-floor');
    const departures = advanceDepartures();
    if (departures.length) {
      statusMessage = departures.join(' ');
      announcement.textContent = statusMessage;
      saveGame();
      render(!manualCheckoutOpen());
    } else renderShiftAlerts();
    return;
  }
  const findFixture = id => featuresFor(state.day).find(feature => tableFeatureProducts(feature).includes(id) &&
    state.fixtures[feature.fixture].items.includes(id))?.fixture ?? state.fixtures.findIndex(fixture => fixture.items.includes(id));
  const remaining = neighbor.basket.filter(id => !state.picked[shopper.index].includes(id))
    .sort((a, b) => (state.fixtures[findFixture(a)]?.spot ?? 0) - (state.fixtures[findFixture(b)]?.spot ?? 0));
  for (const id of remaining) {
    let index = findFixture(id);
    while (index >= 0) {
      if (!await visitFixture(shopper, index)) return;
      if (state.fixtures[index].items.includes(id) && await collectProduct(shopper, id, index)) break;
      if (!shopperIsActive(shopper)) return;
      index = findFixture(id);
    }
  }
  const pickup = pickupOrders(state.day).find(order => order.shopper === neighbor.index);
  if (ledgerLevel() >= 2 && pickup?.items.every(id => state.picked[shopper.index].includes(id))) {
    await finishExpressPickup(shopper, neighbor);
    return;
  }
  if (await interceptableExit(shopper, neighbor)) return;
  const spot = positionAtTill(shopper.index);
  const checkoutRoute = [[sectionLane(shopperSection(shopper)), 15], [66, 15], [66, spot[1]], spot];
  for (const point of checkoutRoute) {
    if (!await walkTo(shopper, point)) return;
  }
  shopper.ready = true;
  for (const waiting of registerQueue()) placeShopper(waiting, positionAtTill(waiting.index), 380);
  renderRegister();
  if (shopper.index === state.served) {
    announcement.textContent = neighbor.name + ' is at the register.';
  }
}

async function finishExpressPickup(shopper, neighbor) {
  for (const point of [[sectionLane(shopperSection(shopper)), 15], [80, 15], [82, 22]]) {
    if (!await walkTo(shopper, point)) return;
  }
  await wait(motionPreference.matches ? 120 : 650);
  if (!shopperIsActive(shopper)) return;
  state.pickupSales[shopper.index] = true;
  void departWithGroceries(shopper, neighbor.basket, true);
  statusMessage = [creditShopSale(neighbor), ...advanceDepartures()].filter(Boolean).join(' ');
  announcement.textContent = 'Pickup collected. ' + statusMessage;
  saveGame();
  render(!manualCheckoutOpen());
}

function renderShoppers() {
  if (state.phase === 'prep') {
    for (const shopper of departingShoppers) shopper.sprite.remove();
    departingShoppers.clear();
  }
  for (const [index, shopper] of activeShoppers) {
    if (state.phase === 'open' && index >= state.served) {
      if (shopper.ready && !shopper.departed) placeShopper(shopper, positionAtTill(index), 440);
    } else {
      activeShoppers.delete(index);
      shopper.sprite.classList.add('leaving');
      setTimeout(() => shopper.sprite.remove(), 320);
    }
  }
  if (state.phase !== 'open') return;
  admitDueShoppers();
}

function admitDueShoppers() {
  lineup().forEach((neighbor, index) => {
    if (index < state.served || state.pickupSales[index] || shopliftAt(index, 'left') || shopliftAt(index, 'paid')) return;
    if (activeShoppers.has(index)) return;
    if (!state.orders?.[neighbor.index] && state.shiftElapsed < arrivalOffset(index, state.visitors.length, state.shiftPeriod)) return;
    const sprite = document.createElement('div');
    sprite.className = 'overhead-shopper' + regularCharacterClass(neighbor);
    sprite.style.setProperty('--sprite-x', spritePosition(shopperSprite(neighbor.index)));
    sprite.innerHTML = floorCharacter(neighbor.name);
    if (shopFeatureAvailable('shopper-chat')) {
      sprite.querySelector('.name').outerHTML = `<button type="button" class="name shopper-talk" data-action="shopper-chat" data-id="${index}"
        aria-haspopup="dialog" aria-label="Talk to ${neighbor.name}" title="Talk to ${neighbor.name}">${neighbor.name}<span aria-hidden="true"> ···</span></button>`;
    }
    const shopper = {sprite, index, neighborIndex: neighbor.index, ready: false};
    activeShoppers.set(index, shopper);
    placeShopper(shopper, entrance, 0);
    updateBasket(shopper);
    shopperLayer.append(sprite);
    void shopForBasket(shopper, neighbor, 0);
  });
}

async function departWithGroceries(shopper, items, pickedUp = false) {
  if (!shopper) return;
  activeShoppers.delete(shopper.index);
  departingShoppers.add(shopper);
  shopper.sprite.querySelector('.shopper-talk')?.remove();
  shopper.sprite.classList.add('carrying-groceries');
  shopper.sprite.querySelector('.shopper-basket').innerHTML = paperBag(items);
  const canWalk = () => departingShoppers.has(shopper) && state.phase !== 'prep';
  const path = pickedUp ? [[66, 22], [66, 80], [40, 84], entrance] : [[66, 40], [66, 80], [40, 84], entrance];
  for (const point of path) {
    if (!await walkTo(shopper, point, canWalk)) return;
  }
  shopper.sprite.classList.add('leaving');
  await wait(motionPreference.matches ? 0 : 320);
  if (departingShoppers.delete(shopper)) shopper.sprite.remove();
}

function characterBody() {
  return `<span class="floor-character"><span class="character-body">
    <i class="sprite-layer leg left-leg"></i><i class="sprite-layer leg right-leg"></i><i class="sprite-layer sprite-upper"></i>
    </span></span>`;
}

function floorCharacter(name) {
  const profile = regularProfiles[name];
  const detail = profile ? `<span class="regular-detail" aria-hidden="true" style="--regular-accent:${profile.accent}"></span>` : '';
  return `${characterBody()}${detail}<span class="shopper-basket"></span><span class="name">${name}</span>`;
}

function spritePosition(sprite) {
  return (100 * sprite / (spriteColumns - 1)) + '%';
}

function shopperSprite(index) {
  return regularProfiles[neighbors[index]?.name]?.sprite ?? shopperSprites[index % shopperSprites.length];
}

function regularCharacterClass(person) {
  const profile = regularProfiles[person.name];
  return profile ? ' story-regular regular-' + profile.portrait : '';
}

function availableRoomStock(id) {
  return state.delivery[id] - state.stockJobs.filter(job => job.product === id && !job.fromBasket).length;
}

function availableBasketStock(id) {
  return state.playerStock.filter(product => product === id).length -
    state.stockJobs.filter(job => job.fromBasket && job.product === id).length;
}

function fixtureFreeStockSpace(index) {
  return capacityFor(state.fixtures[index].kind) - state.fixtures[index].items.length -
    state.stockJobs.filter(job => job.fixture === index).length;
}

function canQueueStock(fixtureIndex, id, fromBasket = false) {
  const fixture = state.fixtures[fixtureIndex];
  return state.phase === 'open' && fixture && fixture.spot !== null && canDisplay(fixture.kind, id) && productAvailable(id) &&
    (fromBasket ? availableBasketStock(id) : availableRoomStock(id)) > 0 && fixtureFreeStockSpace(fixtureIndex) > 0;
}

function addStockJob(fixture, product, worker, fromBasket = false) {
  if (!canQueueStock(fixture, product, fromBasket)) return false;
  state.stockJobs.push({ id: state.nextJob++, fixture, product, worker, fromBasket });
  if (worker === 'player') {
    const counts = countItems(state.fixtures[fixture].items);
    const pending = state.stockJobs.filter(job => job.fixture === fixture && job.product === product).length;
    const targets = state.fixtures[fixture].targets;
    targets[product] = Math.max(targets[product] ?? 0, (counts[product] ?? 0) + pending);
  }
  return true;
}

function returnBasketItem(id) {
  const index = state.playerStock.indexOf(id);
  if (index < 0 || availableBasketStock(id) <= 0) return false;
  state.playerStock.splice(index, 1);
  state.delivery[id]++;
  return true;
}

function renderStockBasket() {
  const panel = document.querySelector('#stock-basket');
  const carrying = state.phase === 'open' && state.playerStock.length > 0;
  panel.hidden = !carrying;
  if (!carrying) return;
  const names = Object.entries(countItems(state.playerStock)).map(([id, units]) => products[id].name + ' × ' + units);
  const label = `Stock basket ${state.playerStock.length}/${playerBasketCapacity}`;
  const pending = state.stockJobs.filter(job => job.fromBasket).length;
  const details = names.join(' · ') + (pending ? ' · ' + pending + ' on the way to shelves' : ' · Tap a highlighted shelf');
  if (panel.dataset.details === details) return;
  panel.dataset.details = details;
  panel.querySelector('strong').textContent = label;
  panel.querySelector('small').textContent = details;
}

function renderPlayerStockBasket(worker) {
  const basket = worker.sprite.querySelector('.player-stock-basket');
  const stock = state.playerStock.join(',');
  if (basket.dataset.stock === stock) return;
  basket.dataset.stock = stock;
  basket.hidden = !state.playerStock.length;
  basket.innerHTML = state.playerStock.map(id => `<span>${productShape(id)}</span>`).join('');
}

function staffStockOrder() {
  const fixtures = [...state.fixtures.entries()].filter(([, fixture]) => fixture.spot !== null);
  return fixtures.sort(([, a], [, b]) => Number(!!b.refillFirst) - Number(!!a.refillFirst) || a.spot - b.spot);
}

function nextStockerJob(worker) {
  const priority = state.staff[worker.key]?.priority;
  const ordered = staffStockOrder().flatMap(([index, fixture]) =>
    Object.entries(fixture.targets).map(([id, target]) => ({index, fixture, id: Number(id), target})));
  const matches = ({index, id}) => priority === 'aisle:' + fixtureSection(index) ||
    priority === 'department:' + categoryFor(id);
  if (priority) ordered.sort((a, b) => Number(matches(b)) - Number(matches(a)));
  for (const {index, fixture, id, target} of ordered) {
    const counts = countItems(fixture.items);
    for (const job of state.stockJobs) {
      if (job.fixture === index) counts[job.product] = (counts[job.product] ?? 0) + 1;
    }
    if ((counts[id] ?? 0) < target && addStockJob(index, id, worker.key)) {
      saveGame();
      return state.stockJobs.at(-1);
    }
  }
  return null;
}

function workerActive(worker) {
  return state.phase !== 'prep' && workers.get(worker.key) === worker;
}

async function walkWorker(worker, route, stillGoing = () => true) {
  for (const point of route) {
    if (!workerActive(worker) || !stillGoing()) return false;
    const distance = Math.hypot(worker.point[0] - point[0], worker.point[1] - point[1]);
    if (distance < 1) continue;
    const speed = staffRoles.stocker.speeds[(worker.level ?? 2) - 1];
    const duration = motionPreference.matches ? 30 : Math.round(Math.max(140, distance * 19) * speed);
    placeShopper(worker, point, duration);
    shopAudio.steps(duration);
    await wait(duration);
    if (!workerActive(worker)) return false;
    worker.arrivedPoint = point;
    if (worker.key === 'player') renderAisleMap();
  }
  return workerActive(worker) && stillGoing();
}

function leaveServiceArea(worker) {
  const [x, y] = worker.point;
  if (x >= playerRegisterPoint[0] && x < 100) return floorWalkRoute(worker.point, [37, 15]);
  if (x >= 66 && x < 100) return [[72, 15], [37, 15]];
  if (x < 30 && y >= 76) return [[37, 82]];
  return [];
}

function routeToStockroom(worker) {
  const from = shopperSection(worker);
  const across = from > 0 ? [[sectionLane(from), 15], [37, 15]] : [];
  return [...leaveServiceArea(worker), ...across, [37, 82], stockroomPoint];
}

function queuePlayerWalk(destination) {
  if (state.phase === 'prep' || layoutTool || !workers.has('player')) return;
  if (destination.area !== 'till') checkoutApproach = null;
  queuedWalk = destination;
  walkTarget = queuedWalk.point;
  renderWalkTarget();
  moveFeedback = workers.get('player').working ? 'Next stop is ' + queuedWalk.name + '.' : '';
  renderWorkers();
  renderRegister();
}

function walkToFixture(index) {
  if (state.phase !== 'open' || layoutTool) return;
  if (!state.fixtures[index] || state.fixtures[index].spot === null) return;
  const [x, y] = fixtureLocation(index);
  const section = fixtureSection(index);
  const lane = sectionLane(section);
  queuePlayerWalk({name: fixtureName(index), section, point: [lane + (x < lane ? -2 : 2), y]});
}

function playerAtStockroom() {
  const player = workers.get('player');
  return player && !player.working && stockroomPoint.every((value, axis) => player.arrivedPoint[axis] === value);
}

function visitStockroom(trigger) {
  if (state.phase !== 'open' || playerAtStockroom()) showView('stockroom', trigger);
  else queuePlayerWalk({name: 'the stockroom', area: 'stockroom', point: stockroomPoint, trigger});
}

function beginCheckout(trigger) {
  if (state.phase !== 'open') {
    showView('till', trigger);
    return;
  }
  const player = workers.get('player');
  const shopper = activeShoppers.get(state.served);
  if (!player || !shopper?.ready || shopper.departed || layoutTool || checkoutApproach) return;
  cancelCashierCheckout();
  receiptExpanded = false;
  if (!player.working && isAtRegister(player)) {
    showView('till', trigger);
    renderRegister();
    return;
  }
  checkoutApproach = {trigger, position: state.served};
  queuePlayerWalk({name: 'the register', area: 'till', point: playerRegisterPoint});
}

function isAtRegister(worker) {
  return worker.arrivedPoint.every((value, index) => value === playerRegisterPoint[index]);
}

function renderWalkTarget() {
  walkMarker.hidden = !walkTarget;
  if (!walkTarget) return;
  walkMarker.style.setProperty('--x', mapX(walkTarget[0]));
  walkMarker.style.setProperty('--y', walkTarget[1] + '%');
}

function centerCamera(point, sprite) {
  const person = sprite?.getBoundingClientRect?.();
  const camera = mapViewport.getBoundingClientRect?.();
  const position = person && camera && person.width
    ? mapViewport.scrollLeft + person.left + person.width / 2 - camera.left
    : point[0] * mapViewport.clientWidth / 100;
  const left = Math.max(0, Math.min(mapViewport.scrollWidth - mapViewport.clientWidth, position - mapViewport.clientWidth / 2));
  mapViewport.scrollTo({left, behavior: motionPreference.matches ? 'instant' : 'smooth'});
}

function centerOnPlayer() {
  const player = workers.get('player');
  if (player) centerCamera(player.point, player.sprite);
}

function markAlertTarget(target) {
  target.classList.add('alert-target');
  setTimeout(() => target.classList.remove('alert-target'), 1200);
}

function floorWalkRoute(start, destination) {
  const bounds = mapWorld.getBoundingClientRect();
  const toFloor = (x, y) => [(x - bounds.left) / bounds.width * worldWidth(), (y - bounds.top) / bounds.height * 100];
  const obstacles = [...mapWorld.querySelectorAll('.map-shelf, .overhead-till, .overhead-stockroom, .basket-rack, .overhead-pickup:not([hidden])')].flatMap(element => {
    const rect = element.getBoundingClientRect();
    const [left, top] = toFloor(rect.left, rect.top);
    const [right, bottom] = toFloor(rect.right, rect.bottom);
    if (start[0] >= left && start[0] <= right && start[1] >= top && start[1] <= bottom) return [];
    return [{left, top, right, bottom}];
  });
  const clear = (from, to) => obstacles.every(({left, top, right, bottom}) => {
    const crossing = (axis, low, high) => {
      const step = to[axis] - from[axis];
      if (step === 0) return from[axis] > low && from[axis] < high ? [-Infinity, Infinity] : [Infinity, -Infinity];
      const offsets = [(low - from[axis]) / step, (high - from[axis]) / step];
      return step > 0 ? offsets : offsets.reverse();
    };
    const [enterX, exitX] = crossing(0, left, right);
    const [enterY, exitY] = crossing(1, top, bottom);
    return Math.max(enterX, enterY, 0) >= Math.min(exitX, exitY, 1);
  });
  if (clear(start, destination)) return [destination];

  const corners = obstacles.flatMap(({left, right, top, bottom}) => [
    [left - 1, top - 2], [right + 1, top - 2], [left - 1, bottom + 2], [right + 1, bottom + 2],
  ]).filter(([x, y]) => x >= 6 && x <= worldWidth() - 6 && y >= 11 && y <= 87);
  const points = [start, destination, ...corners];
  const unvisited = new Set(points.keys());
  const distances = points.map((_, index) => index === 0 ? 0 : Infinity);
  const previous = [];
  while (unvisited.size) {
    const current = [...unvisited].reduce((best, index) => distances[index] < distances[best] ? index : best);
    if (!Number.isFinite(distances[current])) break;
    if (current === 1) {
      const route = [];
      for (let index = current; index !== 0; index = previous[index]) route.unshift(points[index]);
      return route;
    }
    unvisited.delete(current);
    const [x, y] = points[current];
    for (const index of unvisited) {
      const [nextX, nextY] = points[index];
      const distance = distances[current] + Math.hypot(
        (nextX - x) * bounds.width / worldWidth(), (nextY - y) * bounds.height / 100);
      if (distance >= distances[index] || !clear(points[current], points[index])) continue;
      distances[index] = distance;
      previous[index] = current;
    }
  }
  return [];
}

async function walkPlayerTo(worker, destination) {
  let route;
  if (destination.area === 'floor' || destination.area === 'till') route = floorWalkRoute(worker.point, destination.point);
  else if (destination.area === 'stockroom') route = routeToStockroom(worker);
  else {
    const from = shopperSection(worker);
    const across = from !== destination.section ? [[sectionLane(from), 15], [sectionLane(destination.section), 15]] : [];
    route = [...leaveServiceArea(worker), ...across, destination.point];
  }
  moveFeedback = destination.area === 'floor' ? '' : 'Walking to ' + destination.name + '.';
  renderRegister();
  const arrived = await walkWorker(worker, route, () => !layoutTool && !queuedWalk);
  if (!workerActive(worker)) return;
  worker.working = false;
  if (arrived && !queuedWalk && !layoutTool) {
    walkTarget = null;
    renderWalkTarget();
    moveFeedback = '';
    if (destination.area !== 'floor') announcement.textContent = 'At ' + destination.name + '.';
    if (destination.area === 'till' && checkoutApproach) {
      const {trigger, position} = checkoutApproach;
      checkoutApproach = null;
      if (isAtRegister(worker) && state.phase === 'open' && state.served === position && activeShoppers.get(position)?.ready) showView('till', trigger);
    }
    if (destination.area === 'stockroom' && !dialog.open) showView('stockroom', destination.trigger);
  }
  renderWorkers();
  renderRegister();
}

async function runStockTrip(worker, job) {
  if (job.fromBasket) {
    await runBasketStock(worker, job.fixture);
    return;
  }
  const section = fixtureSection(job.fixture);
  const lane = sectionLane(section);
  const [x, y] = fixtureLocation(job.fixture);
  const product = products[job.product].name;
  const destination = 'Aisle ' + (section + 1);
  const roomLane = [37, 82];
  setStaffTask(worker, 'Picking up ' + product.toLowerCase() + ' from the stockroom.');
  if (!await walkWorker(worker, routeToStockroom(worker))) return;
  if (!workerActive(worker)) return;
  facePoint(worker, [worker.point[0] - 1, worker.point[1]]);
  worker.sprite.classList.add('lifting-crate');
  worker.sprite.querySelector('.shopper-basket').innerHTML = productShape(job.product);
  shopAudio.play('cardboard');
  await wait(motionPreference.matches ? 40 : 260);
  worker.sprite.classList.remove('lifting-crate');
  if (!workerActive(worker)) return;
  setStaffTask(worker, 'Taking ' + product.toLowerCase() + ' to ' + destination + '.');
  const out = section > 0 ? [[37, 15], [lane, 15]] : [];
  if (!await walkWorker(worker, [roomLane, ...out, [lane + (x < lane ? -2 : 2), y]])) return;

  facePoint(worker, [x, y]);
  setStaffTask(worker, 'Stocking ' + product.toLowerCase() + ' in ' + destination + '.');
  worker.sprite.classList.add('lowering-crate');
  await wait(motionPreference.matches ? 40 : 220);
  worker.sprite.classList.remove('lowering-crate');
  if (!workerActive(worker)) return;
  worker.sprite.querySelector('.shopper-basket').innerHTML = '';
  const fixture = state.fixtures[job.fixture];
  await transferOnFloor(productShape(job.product), carryPoint(worker), fixtureItemPoint(job.fixture, fixture.items.length));
  if (!workerActive(worker)) return;
  completeStockJob(job);
  finishStockTrip(worker, product + ' stocked in ' + fixtureName(job.fixture) + '.');
}

function completeStockJob(job) {
  if (job.fromBasket) state.playerStock.splice(state.playerStock.indexOf(job.product), 1);
  else state.delivery[job.product]--;
  state.fixtures[job.fixture].items.push(job.product);
  const feature = featuresFor(state.day).find(entry => entry.fixture === job.fixture);
  if (feature?.fixture === job.fixture && feature.items && featureThemes[feature.theme].items.includes(job.product) &&
      !feature.items.includes(job.product)) feature.items.push(job.product);
  state.stockJobs = state.stockJobs.filter(other => other.id !== job.id);
}

function finishStockTrip(worker, message) {
  shopAudio.play('cardboard');
  worker.working = false;
  setStaffTask(worker, '');
  if (worker.key === 'player') statusMessage = message;
  saveGame();
  render(!manualCheckoutOpen());
}

async function runBasketStock(worker, index) {
  const [x, y] = fixtureLocation(index);
  const section = fixtureSection(index);
  const lane = sectionLane(section);
  const from = shopperSection(worker);
  const across = from === section ? [] : [[sectionLane(from), 15], [lane, 15]];
  setStaffTask(worker, 'Taking the basket to ' + fixtureName(index) + '.');
  if (!await walkWorker(worker, [...leaveServiceArea(worker), ...across, [lane + (x < lane ? -2 : 2), y]])) return;
  facePoint(worker, [x, y]);
  const fixture = state.fixtures[index];
  let stocked = 0;
  for (const job of state.stockJobs.filter(entry => entry.worker === 'player')) {
    if (!job.fromBasket || job.fixture !== index) break;
    await transferOnFloor(productShape(job.product), carryPoint(worker), fixtureItemPoint(index, fixture.items.length));
    if (!workerActive(worker)) return;
    completeStockJob(job);
    stocked++;
    renderPlayerStockBasket(worker);
  }
  finishStockTrip(worker, `Stocked ${stocked} ${stocked === 1 ? 'item' : 'items'} in ${fixtureName(index)}.`);
}

async function takeRegister(worker) {
  const position = state.staff.slice(0, Number(worker.key)).filter(person => person.role === 'cashier').length;
  const station = cashierStations[position];
  const route = floorWalkRoute(worker.point, station);
  if (route.length && await walkWorker(worker, route)) {
    worker.ready = true;
    setStaffTask(worker, '');
    renderRegister();
  }
}

function renderWorkers() {
  if (state.phase === 'prep') {
    for (const worker of workers.values()) worker.sprite.remove();
    workers.clear();
    return;
  }
  const staff = state.staff.map((person, index) => ({ ...person, key: String(index) }));
  const actors = [{ key: 'player', role: 'player', level: 2 }, ...staff];
  for (const actor of actors) {
    let worker = workers.get(actor.key);
    if (!worker) {
      const sprite = document.createElement('div');
      sprite.className = `overhead-shopper worker on-floor ${actor.role}-worker`;
      const number = staff.slice(0, Number(actor.key) + 1).filter(person => person.role === actor.role).length;
      const name = actor.key === 'player' ? 'You' : staffRoles[actor.role].name + ' ' + number;
      if (actor.role !== 'player') {
        const appearance = staffRoles[actor.role].looks[number - 1];
        sprite.dataset.look = appearance.look;
        sprite.style.setProperty('--sprite-x', spritePosition(appearance.sprite));
      }
      sprite.innerHTML = floorCharacter(name) + (actor.key === 'player' ? '<span class="player-stock-basket" hidden></span>' : '');
      worker = { ...actor, sprite, ready: false, working: false };
      workers.set(actor.key, worker);
      const start = actor.role === 'stocker' ? stockerStartPoints[number - 1] : actor.role === 'player' ? entrance : stockroomPoint;
      placeShopper(worker, start, 0);
      workerLayer.append(sprite);
      if (actor.role === 'cashier') void takeRegister(worker);
    }
    if (worker.role === 'player') {
      const look = currentGrocerLook();
      worker.sprite.dataset.look = look.key;
      worker.sprite.style.setProperty('--sprite-x', spritePosition(look.sprite));
      renderPlayerStockBasket(worker);
    }
    if (worker.role === 'cashier' || worker.working || (worker.key === 'player' && manualCheckoutOpen())) continue;
    let job = worker.key === 'player' && checkoutApproach ? null : state.stockJobs.find(item => item.worker === worker.key);
    if (!job && state.phase === 'open' && worker.role === 'stocker') job = nextStockerJob(worker);
    if (job) {
      worker.working = true;
      void runStockTrip(worker, job);
    } else if (worker.key === 'player' && queuedWalk && !layoutTool) {
      const destination = queuedWalk;
      queuedWalk = null;
      worker.working = true;
      void walkPlayerTo(worker, destination);
    }
  }
  renderAisleMap();
  if (dialogView === 'staff') {
    for (const worker of workers.values()) setStaffTask(worker, worker.task);
  }
}

function manualCheckoutOpen() {
  return state.phase === 'open' && dialog.open && ['till', 'checkout', 'terminal'].includes(dialogView);
}

function cancelCashierCheckout() {
  clearTimeout(cashierTimer);
  cashierTimer = undefined;
  for (const worker of workers.values()) {
    if (worker.role === 'cashier' && worker.task) setStaffTask(worker, '');
  }
}

function maybeAutoCheckout() {
  if (cashierTimer || checkoutApproach || state.phase !== 'open' || !state.autoCashier || manualCheckoutOpen() ||
      !activeShoppers.get(state.served)?.ready) return;
  const available = [...workers.values()].filter(worker => worker.role === 'cashier' && worker.ready);
  const cashier = available[(state.served - state.missed) % available.length];
  if (!cashier) return;
  const position = state.served;
  facePoint(cashier, activeShoppers.get(position).point);
  setStaffTask(cashier, 'Serving ' + lineup()[position].name + '.');
  cashierTimer = setTimeout(() => {
    cashierTimer = undefined;
    setStaffTask(cashier, '');
    if (state.phase !== 'open' || state.served !== position || !state.autoCashier || manualCheckoutOpen()) {
      maybeAutoCheckout();
      return;
    }
    const neighbor = lineup()[position];
    if (!neighbor.basket.length) return;
    neighbor.basket.forEach((_, index) => shopAudio.play('scan', index * .13));
    statusMessage = 'Cashier served ' + neighbor.name + '. ' + finishSale(neighbor);
    saveGame();
    render();
    announcement.textContent = statusMessage;
  }, staffRoles.cashier.delays[cashier.level - 1] * (state.registerLamp && state.registerLampLit ? .8 : 1));
}

function panelNavigation(scope, tabs, label = 'Sections') {
  const active = tabs.some(([key]) => key === dialogPanels[scope]) ? dialogPanels[scope] : tabs[0][0];
  const markup = tabs.length > 1 ? `<div class="panel-nav" role="group" aria-label="${label}">
    ${tabs.map(([key, name]) => `<button type="button" class="secondary" data-action="panel-tab" data-scope="${scope}"
      data-id="${key}" aria-pressed="${key === active}" aria-controls="dialog-panel">${name}</button>`).join('')}</div>` : '';
  return {active, markup};
}

function renderDialog() {
  const views = { board: boardView, farmer: farmerView, upgrades: upgradesView, terminal: terminalView,
    fixture: fixtureView, stockroom: stockroomView, forecast: forecastView, staff: staffView,
    prices: pricingView, 'price-editor': priceEditorView, sound: soundView, story: storyView,
    'fixture-storage': fixtureStorageView, departments: departmentsView, restock: restockView, menu: menuView, journal: journalView,
    appearance: appearanceView, display: displayView, features: featuresView, community: communityView,
    calendar: calendarView, bundles: bundlesView, specialties: specialtiesView,
    ledger: ledgerView, market: marketView, planner: plannerView, projects: projectsView, gameplay: gameplayView,
    'supplier-cart': supplierCartView, bakery: bakeryView, storefront: storefrontView, scrapbook: scrapbookView,
    'catalog-unlock': catalogUnlockView, 'store-sign': storeSignView, neighborhood: neighborhoodView, quests: questsView,
    'evening-special': eveningSpecialView, photo: photoView, 'window-view': windowView, 'shopper-chat': shopperChatView,
    'tutorial-note': tutorialView };
  const view = views[dialogView] || (state.phase === 'open' ? checkoutView : closeView);
  const openHelp = dialog.dataset.view === dialogView && dialogContent.querySelector('.shop-help')?.open;
  const openMarketDetails = dialog.dataset.view === 'market' && dialogView === 'market' && dialogContent.querySelector('.market-extra')?.open;
  dialogContent.innerHTML = view();
  if (openMarketDetails && dialogContent.querySelector('.market-extra')) dialogContent.querySelector('.market-extra').open = true;
  const help = shopHelp[dialogView];
  if (help) dialogContent.querySelector('h2')?.insertAdjacentHTML('afterend',
    `<details class="shop-help"${openHelp ? ' open' : ''}><summary>Help</summary><p>${help}</p></details>`);
  dialogTitle.replaceChildren(...dialogContent.querySelectorAll('#dialog-title'));
  dialog.querySelector('.dialog-back').hidden = !dialogTrail.length || ['till', 'checkout', 'terminal'].includes(dialogView);
  for (const button of dialogContent.querySelectorAll('button[data-action]')) {
    if (!shopFeatureAvailable(button.dataset.action)) button.hidden = true;
    else if (shopHelp[button.dataset.action]) button.title = shopHelp[button.dataset.action];
  }
  dialog.dataset.view = dialogView;
  dialog.classList.toggle('market-dialog', dialogView === 'market');
  dialog.classList.toggle('dock-dialog', !['till', 'checkout', 'terminal', 'catalog-unlock', 'fixture'].includes(dialogView));
  if (dialogView === 'market') scheduleMarketArrival();
  if (dialogView === 'terminal') dialogContent.querySelector('#card-total').value = cardEntry;
  if (dialogView === 'store-sign') dialogContent.querySelector('#store-name-field').value = state.storeName || 'Corner Market';
  if (dialogView === 'price-editor') dialogContent.querySelector('#price-total').value = priceDraft;
  if (dialogView === 'bundles' && state.phase !== 'open') {
    dialogContent.querySelector('#bundle-name').value = bundleDraft?.name ?? '';
    dialogContent.querySelector('#bundle-price').value = bundleDraft?.price ?? '';
  }
}

function menuView() {
  const sections = [
    ['shop', 'Shop', [
      ['Plan & stock', [['planner', 'Planner'], ['forecast', 'Forecast & preorders'], ['restock', 'Restock'], ['farmer', 'Suppliers'], ['prices', 'Prices']]],
      ['Run your shop', [['staff', 'Staff'], ['bakery', 'Bakery'], ['bundles', 'Custom bundles'], ['evening-special', 'Evening special']]],
    ]],
    ['design', 'Design', [
      ['Shop & displays', [['upgrades', 'Shop upgrades'], ['projects', 'Shop projects'], ['storefront', 'Storefront'], ['features', 'Featured display'], ['store-sign', 'Shop name and sign']]],
    ]],
    ['neighbors', 'Neighborhood', [
      ['Local life', [['board', 'Noticeboard'], ['calendar', 'Calendar'], ['community', 'Community orders'], ['market', 'Weekend markets'], ['quests', 'Weekly quests']]],
    ]],
    ['progress', 'Progress', [
      ['Milestones & memories', [['ledger', 'Shop ledger'], ['departments', 'Department reputation'], ['specialties', 'Shop specialties'], ['journal', 'Journal'], ['scrapbook', 'Scrapbook']]],
    ]],
    ['settings', 'Settings & saves', [
      ['Preferences', [['appearance', 'Appearance'], ['display', 'Display'], ['sound', 'Sound'], ['gameplay', 'Gameplay']]],
    ]],
  ];
  const available = sections.filter(([, , groups]) => groups.some(([, links]) => links.some(([action]) => shopFeatureAvailable(action))));
  const {active, markup} = panelNavigation('menu', available, 'Shop menu sections');
  const groups = available.find(([key]) => key === active)[2];
  return `<h2 id="dialog-title">Shop menu</h2>${markup}<div id="dialog-panel">
    ${groups.map(([heading, links]) => menuGroup(heading, links)).join('')}
    ${active === 'settings' ? `<div class="save-menu"><h3>Save and exit</h3>
      <p class="intro">${showcaseProfile ? 'Demo save' : 'Save slot ' + slotNumber} · ${launchSave.status === 'blocked' ? 'Saving unavailable' : 'Autosave on this device'}</p>
      <div class="actions"><button class="secondary" data-action="save-now">Save now</button>
        <button class="secondary" data-action="save-export">Export backup</button>
        <button class="primary" data-action="save-title">Save &amp; return to title</button></div>
      <p class="intro" id="save-feedback" role="status" hidden></p>
    </div>` : ''}</div>`;
}

function menuGroup(heading, links) {
  const options = links.filter(([action]) => shopFeatureAvailable(action));
  return options.length ? `<section class="menu-section">${heading ? `<h3>${heading}</h3>` : ''}
    <div class="game-menu">${options.map(([action, label]) => menuLink(action, label)).join('')}</div></section>` : '';
}

function menuLink(action, label) {
  return `<button class="secondary menu-tile" data-action="${action}"><span aria-hidden="true">${menuIcons[action] ?? '•'}</span><span>${label}</span></button>`;
}

function eveningSpecialView() {
  const day = planningDay();
  const special = state.eveningSpecial?.day === day ? state.eveningSpecial : null;
  const editable = state.phase !== 'open' || shopLight() !== 'evening';
  const rows = products.flatMap((product, id) => {
    const stock = stockOnShelves(id);
    if (!stock || !productAvailable(id, day)) return [];
    const price = state.phase === 'open' ? retailPrice(id) : priceForOpening(id);
    return [`<li class="catalog-row upgrade-row"><span><strong>${product.name}</strong><small>${stock} on display · ${money(bakeryDiscount(price, 10))} after 18:00</small></span>
      <button class="secondary" data-action="set-evening-special" data-id="${id}" aria-pressed="${special?.id === id}" ${editable ? '' : 'disabled'}>${special?.id === id ? 'Selected' : 'Feature'}</button></li>`];
  }).join('');
  return `<h2 id="dialog-title">Evening special</h2>
    <p class="intro">Day ${day} · Pick one grocery before 18:00. Evening shoppers get 10% off while it’s on display. Shoppers who like that type of grocery may look for it.</p>
    ${special ? `<p class="note"><strong>${products[special.id].name}</strong><small>${stockOnShelves(special.id)} on display</small></p>` : '<p class="note">No special selected.</p>'}
    ${editable && special ? '<button class="secondary" data-action="clear-evening-special">Clear special</button>' : ''}
    ${editable && rows ? `<ul class="catalog">${rows}</ul>` : ''}
    ${editable && !rows ? '<p class="intro">Stock a shelf to choose a special.</p>' : ''}`;
}

function storeSignView() {
  return `<h2 id="dialog-title">${state.storeName ? 'Shop name and sign' : 'Name your grocery'}</h2>
    <form id="store-sign-form">
      <label class="amount-field" for="store-name-field">Store name
        <input id="store-name-field" name="name" maxlength="28" required autocomplete="off">
      </label>
      <fieldset class="store-sign-options"><legend>Sign style</legend>
        ${Object.entries(storeSignStyles).map(([style, label]) => `<label>
          <input type="radio" name="sign" value="${style}" ${style === state.storeSignStyle ? 'checked' : ''}>
          <span class="store-sign" data-sign="${style}">${label}</span></label>`).join('')}
      </fieldset>
      <button class="primary" type="submit">Set shop sign</button>
    </form>`;
}

function neighborhoodView() {
  const groups = [['neighbors', 'Neighborhood', [['board', 'Noticeboard'], ['calendar', 'Calendar'], ['community', 'Community orders'], ['market', 'Weekend markets']]],
    ['progress', 'Progress', [['ledger', 'Shop ledger'], ['departments', 'Department reputation'], ['specialties', 'Shop specialties'], ['scrapbook', 'Scrapbook']]]]
    .filter(([, , links]) => links.some(([action]) => shopFeatureAvailable(action)));
  if (!groups.length) return '<h2 id="dialog-title">Neighborhood and progress</h2>';
  const {active, markup} = panelNavigation('neighborhood', groups, 'Neighborhood sections');
  return `<h2 id="dialog-title">Neighborhood and progress</h2>${markup}<div id="dialog-panel">
    ${menuGroup('', groups.find(([key]) => key === active)[2])}</div>`;
}

function gameplayView() {
  return `<h2 id="dialog-title">Gameplay</h2>
    ${shiftLengthView()}
    ${state.guidedStart && state.day <= guidedHints.length ? `<button class="secondary" data-action="toggle-guide" aria-pressed="${!state.guideHidden}">First two weeks guide</button>` : ''}
    <p class="intro">When shoplifting is on, a shopper may head for the exit with a basket before paying. Tap the shopper before they leave to ask them to return and pay.</p>
    <div class="display-options"><button class="secondary" data-action="toggle-shoplifting" aria-pressed="${state.shoplifting}">
      <span>Shoplifting</span><small aria-hidden="true">${state.shoplifting ? 'On' : 'Off'}</small></button></div>`;
}

function shiftLengthView() {
  const day = state.phase === 'prep' ? state.day : state.day + 1;
  return `<section class="note shift-length"><strong>Day ${day} shift length</strong>
    <small>Quiet shifts aim for four shoppers. Booked orders and accepted follow-ups still get a visit. Fewer shoppers mean fewer chances to make sales.</small>
    <div class="actions">
      <button class="secondary" data-action="shift-length" data-id="0" aria-pressed="${!state.quietShifts}">Regular</button>
      <button class="secondary" data-action="shift-length" data-id="1" aria-pressed="${state.quietShifts}">Quiet</button>
    </div></section>`;
}

function bakeryView() {
  const day = planningDay();
  const id = morningSpecial(day);
  const price = id === null ? 0 : day === state.day && state.phase === 'open' ? retailPrice(id) : priceForOpening(id);
  const dayOld = dayOldOnHand();
  const donation = state.bakeryDonation?.day === state.day ? state.bakeryDonation : null;
  const canDonate = dayOld.length && state.phase !== 'open' && !state.stockJobs.length;
  return `<h2 id="dialog-title">Bakery</h2>
    <div class="note"><strong>Day-old stock</strong>
      <small>Baked goods become day-old the next morning. Shoppers buy older units first, and they stay sellable.</small>
      <small>${dayOld.length ? dayOld.map(item => `${products[item.id].name} × ${item.count}`).join(' · ') : 'No day-old stock available.'}</small>
      <div class="freshness-actions"><button class="secondary" data-action="toggle-day-old" aria-pressed="${state.dayOldMarkdown}">25% day-old markdown · ${state.dayOldMarkdown ? 'On' : 'Off'}</button>
      <button class="secondary" data-action="donate-day-old" ${canDonate ? '' : 'disabled'}>Donate day-olds</button></div>
      <small>Donate before opening or after closing to earn Bakery reputation once per day.</small>
      ${donation ? `<small>${donation.units} donated today${donation.reputation ? ' · +1 Bakery reputation' : ''}</small>` : ''}</div>
    ${id === null ? '<p class="intro">Unlock the Baked Section Expansion to run a morning special and closing markdown.</p><button class="secondary" data-action="upgrades">Shop upgrades</button>' : `<div class="note bakery-special"><span class="catalog-icon" aria-hidden="true">${productShape(id)}</span><div>
      <strong>Day ${day} morning special · ${products[id].name}</strong>
      <small>${money(bakeryDiscount(price, 10))} with the morning discount · ${stockOnShelves(id)} on display</small></div></div>
    <p class="intro">Stock the special before opening. The first three arriving shoppers get 10% off it while it’s on display.</p>
    <div class="note"><strong>Closing markdown</strong><small>The last two arriving shoppers get 20% off baked goods that are still on display.</small>
      <button class="secondary" data-action="toggle-markdown" aria-pressed="${state.bakeryMarkdown}">Closing markdown · ${state.bakeryMarkdown ? 'On' : 'Off'}</button></div>`}`;
}

function canBuildProject(project) {
  return state.phase === 'close' && fixtureCount() < maximumFixtureSpots &&
    !state.fixtures.some(fixture => fixture.kind === project.kind) &&
    (state.departmentPoints[project.category] ?? 0) >= 3 && state.wallet - project.price >= restockReserve();
}

function projectsView() {
  const rows = shopProjects.map((project, index) => {
    const fixture = state.fixtures.find(option => option.kind === project.kind);
    const rep = state.departmentPoints[project.category] ?? 0;
    const room = project.kind === 'cold-wall' ? 'chilled groceries' : project.category.toLowerCase() + ' groceries';
    const shopper = neighbors.find(person => person.department === project.category);
    return `<li class="catalog-row upgrade-row"><span><strong>${project.name}</strong>
      <small>${project.capacity} spaces for ${room}. ${shopper.name} can visit and look for products from this section.</small>
      <small>${rep}/3 ${project.category} reputation${fixture?.spot === null ? ' · In fixture storage' : ''}</small></span>
      <button class="secondary" data-action="build-project" data-id="${index}" ${canBuildProject(project) ? '' : 'disabled'}>${fixture ? 'Built' : money(project.price)}</button></li>`;
  }).join('');
  return `<h2 id="dialog-title">Shop projects</h2>
    <p class="intro">Build after closing. Each project needs a fixture spot, three department reputation points, and funds above your restock reserve.</p>
    <p class="receipt-line"><span>Balance</span><strong>${money(state.wallet)}</strong></p>
    <p class="receipt-line"><span>Fixture spaces used</span><strong>${fixtureCount()}/${maximumFixtureSpots}</strong></p>
    <ul class="catalog">${rows}</ul>`;
}

function plannerView() {
  const day = state.day + 1;
  const event = eventFor(day);
  const weather = weatherTypes[weatherForDay(day)];
  const special = morningSpecial(day);
  const evening = state.eveningSpecial?.day === day ? state.eveningSpecial : null;
  const weeklyEventDay = Array.from({length: 7}, (_, index) => day + index).find(value => eventFor(value));
  const itemsNeeded = forecastDemand(day).flatMap((wanted, id) => {
    const shortage = wanted - stockOnShelves(id) - state.delivery[id];
    return shortage > 0 && productAvailable(id, day) ? [{id, shortage}] : [];
  }).sort((a, b) => b.shortage - a.shortage).slice(0, 6);
  const pickups = [
    ...pickupOrders(day).map(order => neighbors[order.shopper].name + ' · ' + order.items.map(id => products[id].name).join(', ')),
    ...state.stallHolds.filter(hold => hold.day <= day).map(hold => neighbors[hold.shopper].name + ' · ' + products[hold.id].name + ' reserved at the market'),
  ];
  const venueCards = weekendVenues.map((venue, index) =>
    `<li><strong>${venue.name}</strong> ${venueUnlocked(index) ? '· Unlocked' : index === 0 ? '· Market landmark required' : venueUnlockProgress(index)}</li>`).join('');
  return `<h2 id="dialog-title">Shop planner</h2>
    <p class="note"><strong>Tomorrow · Day ${day} · ${weather.label}</strong><small>${state.quietShifts ? 'Quiet shift · ' : ''}${visitorPlan(day).length} expected shoppers</small>
    <small>${event ? event.name + ' · ' + event.note : 'Next event · Day ' + weeklyEventDay + ' · ' + eventFor(weeklyEventDay).name}</small>
    <small>Ada’s seasonal crate · ${products[seasonalProduct(day)].name}</small>
    ${special !== null ? `<small>Morning special · ${products[special].name} · ${stockOnShelves(special)} on display</small>` : ''}
    ${evening ? `<small>Evening special · ${products[evening.id].name} after 18:00</small>` : ''}</p>
    ${shiftTakeawayView()}
    <section><h3>Upcoming pickups</h3>${pickups.length ? `<ul class="forecast-list">${pickups.map(pickup => `<li>${pickup}</li>`).join('')}</ul>` : '<p class="intro">No pickups booked for tomorrow.</p>'}
    ${followupRows()}</section>
    <section><h3>Stock gaps for tomorrow</h3>${itemsNeeded.length ? `<ul class="forecast-list">${itemsNeeded.map(({id, shortage}) =>
      `<li><strong>${products[id].name}</strong> · Short ${shortage}</li>`).join('')}</ul>` : '<p class="intro">Shelves and stockroom cover the forecast.</p>'}
    <button class="secondary" data-action="restock">Restock list</button></section>
    <section><h3>Weekend venues</h3><ul class="planner-venues">${venueCards}</ul></section>
    <div class="actions"><button class="secondary" data-action="calendar">Calendar</button><button class="secondary" data-action="community">Community orders</button>
      <button class="secondary" data-action="market">Weekend markets</button><button class="secondary" data-action="projects">Shop projects</button></div>`;
}

function ledgerView() {
  const level = ledgerLevel();
  const log = state.ledger;
  const reputation = Math.max(0, ...Object.values(state.departmentPoints));
  const project = Math.max(0, ...Object.values(log.specialty));
  const milestones = [
    ['First regulars', 'Use a second featured display',
      `Finish shifts (${log.shifts}/3). Then fulfill a preorder and sell a bundle (${log.preorders}/1 and ${log.bundles}/1), or move featured stock and sell seasonal fruit (${log.featured}/4 and ${log.seasonal}/3).`],
    ['Neighborhood favorite', 'Open an express pickup counter for booked orders',
      `Reach 7 points in any department (${reputation}/7). Then fulfill 3 community orders (${log.community}/3), or fulfill 4 preorders and sell 4 bundles (${log.preorders}/4 and ${log.bundles}/4).`],
    ['Market landmark', 'Join weekend markets with your own stall',
      `Make sales on 3 neighborhood event days (${log.events}/3). While a specialty is active, sell 12 items in that department (${project}/12 in your strongest project).`],
  ];
  return `<h2 id="dialog-title">Shop ledger</h2><ol class="ledger-list">${milestones.map(([title,reward,requirements], index) =>
    `<li class="note${level > index ? ' ledger-complete' : ''}"><strong>${title} · ${level > index ? 'Unlocked' : level === index ? 'In progress' : 'Locked'}</strong><small>${requirements}</small><small>${reward}</small></li>`).join('')}</ol>
    <button class="secondary" data-action="market">Weekend markets</button>`;
}

function currentWeekend() {
  return state.weekend?.week === gameWeek(state.day) ? state.weekend : null;
}

function canJoinWeekend() {
  return ledgerLevel() >= 3 && state.phase === 'close' && [0, 6].includes(state.day % 7) &&
    !currentWeekend() && !state.stockJobs.length;
}

function venueUnlocked(index) {
  if (!weekendVenues[index] || ledgerLevel() < 3) return false;
  return weekendVenues.slice(1, index + 1).every((venue, previous) =>
    state.venueSales[previous] >= venue.salesToUnlock && state.venueWeekends[previous] >= venue.weekendsToUnlock);
}

function venueUnlockProgress(index) {
  const venue = weekendVenues[index];
  if (!venue?.salesToUnlock || venueUnlocked(index)) return '';
  const previous = weekendVenues[index - 1];
  return `<small>${previous.name} · ${Math.min(state.venueSales[index - 1], venue.salesToUnlock)}/${venue.salesToUnlock} sales ·
    ${Math.min(state.venueWeekends[index - 1], venue.weekendsToUnlock)}/${venue.weekendsToUnlock} completed weekends</small>`;
}

function stallCapacity() {
  return 6 + 4 * (state.stallUpgrades.space ?? 0);
}

function stallStock(market) {
  return market.items.filter(Number.isInteger);
}

function planStallSetup(market, setup) {
  const packed = countItems(stallStock(market));
  const remaining = {};
  const items = setup.items.slice(0, stallCapacity()).map(id => {
    if (!Number.isInteger(id) || !products[id]) return null;
    const available = remaining[id] ?? (availableRoomStock(id) + (packed[id] ?? 0));
    if (available <= 0) return null;
    remaining[id] = available - 1;
    return id;
  });
  const front = Number.isInteger(setup.front) && items.includes(setup.front) ? setup.front : null;
  return {items, front};
}

function loadStallSetup(market) {
  const setup = state.stallSetups[market?.venue];
  if (market?.stage !== 'setup' || !setup) return '';
  const plan = planStallSetup(market, setup);
  const packed = stallStock(plan);
  for (const id of stallStock(market)) state.delivery[id]++;
  for (const id of packed) state.delivery[id]--;
  market.items = plan.items;
  market.front = plan.front;
  market.frontSpot = setup.frontSpot ?? 1;
  if (setup.placements) state.marketDecor[market.venue] = {...setup.placements};
  marketArrangeSlot = null;
  stallDecorSource = null;
  previewStallSetup = false;
  const skipped = stallStock(setup).length - packed.length;
  return `Loaded setup with ${packed.length} packed.${skipped ? ` Left ${skipped} saved ${skipped === 1 ? 'slot' : 'slots'} empty.` : ''}`;
}

function stallLayoutSnapshot(market) {
  return {items: [...market.items], front: market.front, frontSpot: market.frontSpot ?? 1,
    placements: {...state.marketDecor[market.venue]}};
}

function undoStallPlacement() {
  const market = currentWeekend();
  const previous = stallUndo.at(-1);
  if (market?.stage !== 'setup' || !previous) return '';
  const current = countItems(stallStock(market));
  const desired = countItems(stallStock(previous));
  const changes = products.map((_, id) => (current[id] ?? 0) - (desired[id] ?? 0));
  if (changes.some((change, id) => change < 0 && availableRoomStock(id) < -change)) {
    return 'The stockroom no longer has enough groceries to undo that placement.';
  }
  stallUndo.pop();
  changes.forEach((change, id) => { state.delivery[id] += change; });
  market.items = previous.items;
  market.front = previous.front;
  market.frontSpot = previous.frontSpot;
  state.marketDecor[market.venue] = previous.placements;
  marketArrangeSlot = stallDecorSource = null;
  return 'Undid the last stall placement.';
}

function marketFreshness(id) {
  return categoryFor(id) === 'Bakery' ? unreservedDayOld(id) > 0 : undefined;
}

function marketShelfPrice(id) {
  return state.dayOldMarkdown && marketFreshness(id) ? bakeryDiscount(retailPrice(id), 25) : retailPrice(id);
}

function takeStallItem(market, id) {
  const slot = market.items.lastIndexOf(id);
  if (slot === -1) return false;
  market.items[slot] = null;
  if (market.front === id && !market.items.includes(id)) market.front = null;
  return true;
}

function marketVisitorCount(market) {
  return weekendVenues[market.venue].visitors + Number(Boolean(state.stallUpgrades.flowers));
}

function nextMarketRequest(market) {
  const venue = weekendVenues[market.venue];
  const shopper = (market.visited + market.venue * 3 + market.week) % neighbors.length;
  const wishes = wishList(shopper, state.day, {atMarket: true});
  const packed = [...new Set(stallStock(market))];
  const featured = packed.filter(id => venue.categories.includes(categoryFor(id)));
  const preferred = featured.filter(id => wishes.includes(id) || personalityFor(shopper).seasonal && products[id].seasonal);
  const venueWishes = wishes.filter(id => venue.categories.includes(categoryFor(id)));
  const choices = [preferred, featured, packed.filter(id => wishes.includes(id)), venueWishes, wishes].find(list => list.length);
  const front = market.front;
  const followDisplay = packed.includes(front) &&
    (wishes.includes(front) || venue.categories.includes(categoryFor(front)) || personalityFor(shopper).seasonal) &&
    marketRoll(state.day, market.visited, market.venue + 119, 100) < 62;
  const id = followDisplay ? front : choices[marketRoll(state.day, market.visited, market.venue + 81, choices.length)];
  return {shopper, id, original: id, price: marketShelfPrice(id), dayOld: marketFreshness(id), noticedDisplay: followDisplay};
}

function scheduleMarketArrival() {
  const market = currentWeekend();
  if (market?.stage !== 'open' || marketTimer || marketArrival === market.request) return;
  const request = market.request;
  const walking = marketWalking === request;
  const reducedMotion = motionPreference.matches;
  const pause = 2800 + marketRoll(state.day, market.visited, market.venue + 97, 1201);
  marketTimer = setTimeout(() => {
    marketTimer = undefined;
    if (!dialog.open || dialogView !== 'market' || currentWeekend()?.request !== request) return;
    marketDeparture = null;
    if (walking || reducedMotion) {
      marketWalking = null;
      marketArrival = request;
    } else {
      marketWalking = request;
    }
    renderDialog();
  }, walking ? stallWalkDuration : pause + (reducedMotion ? stallWalkDuration : 0));
}

function pauseMarketArrival() {
  clearTimeout(marketTimer);
  marketTimer = undefined;
  marketWalking = null;
  marketDeparture = null;
  marketTalkOpen = false;
  marketArrangeSlot = null;
}

function marketPriceLimit(request, id = request.id) {
  const cap = shopperPriceLimit(request.shopper, id);
  return Math.min(shopperBudget(request.shopper), request.sampled === id ? Math.round(cap * 1.15) : cap);
}

function marketReadyToSell(market) {
  const request = market.request;
  return marketArrival === request && request && market.items.includes(request.id) &&
    request.price <= marketPriceLimit(request);
}

function finishWeekend(market) {
  for (const id of stallStock(market)) state.delivery[id]++;
  market.completed = market.visited >= marketVisitorCount(market) && market.sold > 0;
  const earnedPostcard = market.completed && !hasVenuePostcard(market.venue);
  if (market.completed) state.venueWeekends[market.venue]++;
  if (market.stage === 'open') {
    state.scrapbook.push({
      kind: 'market', day: state.day, venue: market.venue, photo: market.photo ?? stallPhoto(market),
      visitors: market.visited, sales: market.sold, revenue: market.revenue, completed: market.completed,
      activity: Boolean(market.activity?.paid),
    });
  }
  delete market.photo;
  market.items = [];
  market.front = null;
  market.stage = 'done';
  market.closedDay = state.day;
  market.request = null;
  marketArrival = null;
  marketWalking = null;
  clearTimeout(marketTimer);
  marketTimer = undefined;
  return earnedPostcard ? weekendVenues[market.venue].name + ' postcard added to the scrapbook.' : '';
}

function advanceMarketActivity(market, type) {
  const track = market.activity;
  const activity = weekendVenues[market.venue].activity;
  if (!track || track.paid || ['taste', 'display', 'bundle'][market.venue] !== type) return '';
  track.count++;
  if (track.count < activity.goal) return '';
  track.paid = true;
  state.wallet += activity.reward;
  return activity.name + ' complete. ' + money(activity.reward) + ' earned.';
}

function stallContestBundle(market) {
  const offer = state.bundleOffer;
  const request = market?.request;
  if (market?.venue !== 2 || !market.activity || !offer || !request ||
      offer.items.filter(id => ['Bakery', 'Dairy', 'Pantry'].includes(categoryFor(id))).length < 2 ||
      !offer.items.every(id => market.items.includes(id))) return null;
  const budget = Math.min(shopperBudget(request.shopper), offer.items.reduce((sum, id) => sum + marketPriceLimit(request, id), 0));
  const subtotal = offer.items.reduce((sum, id) => sum + marketShelfPrice(id), 0);
  const wishes = wishList(request.shopper, state.day, {atMarket: true});
  return offer.price < subtotal && offer.price <= budget && offer.items.some(id => id === request.id || wishes.includes(id)) ? offer : null;
}

function serveWeekend(market, action) {
  const request = market?.request;
  const sell = action === 'sell-stall';
  const hold = action === 'hold-stall';
  const bundle = action === 'sell-stall-bundle' ? stallContestBundle(market) : null;
  if (action === 'sell-stall-bundle' && !bundle) return '';
  if (market?.stage !== 'open' || !request || marketArrival !== request || ((sell || hold) && !marketReadyToSell(market))) return '';
  const nextVenue = market.venue + 1;
  const wasUnlocked = venueUnlocked(nextVenue);
  let activityReward = '';
  let followup = '';
  if (sell || bundle) {
    const frontSale = sell && request.noticedDisplay && request.id === market.front && (request.original ?? request.id) === request.id;
    const price = bundle?.price ?? request.price;
    for (const id of bundle?.items ?? [request.id]) {
      takeStallItem(market, id);
      market.cost += consumeUnitCost(id, bundle ? marketFreshness(id) : request.dayOld);
    }
    market.revenue += price;
    market.sold++;
    state.venueSales[market.venue]++;
    state.wallet += price;
    shopAudio.play('payment');
    if (frontSale || bundle) activityReward = advanceMarketActivity(market, frontSale ? 'display' : 'bundle');
    if (sell && request.substituted) {
      followup = startFollowup(request.shopper, request.id);
      rememberShopper(request.shopper, 'recommendation', request.id);
    }
  }
  if (hold) {
    takeStallItem(market, request.id);
    state.stallHolds.push({day: state.day + 1, shopper: request.shopper, id: request.id, price: request.price, dayOld: request.dayOld});
  }
  marketDeparture = request;
  marketArrival = null;
  marketTalkOpen = false;
  market.visited++;
  let keepsake = '';
  if (market.visited >= marketVisitorCount(market)) keepsake = finishWeekend(market);
  else market.request = nextMarketRequest(market);
  const result = bundle ? bundle.name + ' sold for ' + money(bundle.price) + '.'
    : sell ? products[request.id].name + ' sold for ' + money(request.price) + '.'
    : hold ? products[request.id].name + ' reserved for ' + neighbors[request.shopper].name + ' on Day ' + (state.day + 1) + '.'
    : neighbors[request.shopper].name + ' moved on.';
  const unlocked = !wasUnlocked && venueUnlocked(nextVenue) ? weekendVenues[nextVenue].name + ' unlocked.' : '';
  return [result, activityReward, followup, keepsake, unlocked].filter(Boolean).join(' ');
}

function marketActor(person, kind, look = '', remark = '') {
  const walking = kind.includes('market-entering') || kind === 'market-leaving';
  const sprite = person.sprite ?? shopperSprite(neighbors.indexOf(person));
  return `<div class="overhead-shopper on-floor market-actor ${kind}${look ? ' player-worker' : regularCharacterClass(person)}" data-look="${look}" data-facing="${walking ? 'east' : look ? 'south' : 'north'}"
      ${remark ? '' : 'aria-hidden="true"'} style="--sprite-x:${spritePosition(sprite)}">${floorCharacter(person.name)}
      ${remark ? `<button type="button" class="shopper-chatter" data-action="talk-stall" aria-expanded="${marketTalkOpen}"
        aria-label="Talk to ${person.name}. ${remark}">${remark}</button>` : ''}</div>`;
}

function marketRemark(market) {
  const {request, visited, venue} = market;
  if (request.substituted) return 'Thanks, that will work for me.';
  if (request.sampled === request.id) return 'Thanks for letting me try it!';
  if (!market.items.includes(request.id)) return 'I’ll keep an eye out for it.';
  if (!marketReadyToSell(market)) return 'I’ll pass at that price today.';
  return casualRemark(request.shopper, visited + venue * 23 + 104);
}

function stallAlternatives(market) {
  const request = market.request;
  const original = categoryFor(request.original ?? request.id);
  return [...new Set(stallStock(market))].filter(id => id !== request.id &&
    (categoryFor(id) === original || neighbors[request.shopper].interests.includes(categoryFor(id))) &&
    marketShelfPrice(id) <= marketPriceLimit(request, id));
}

function marketTalkView(market) {
  const request = market.request;
  const alternatives = stallAlternatives(market);
  return `<section class="stall-conversation" aria-label="Conversation with ${neighbors[request.shopper].name}">
    <p class="intro">Recommend an item or hold it for their next visit to the shop.</p>
    ${alternatives.length ? `<div class="actions">${alternatives.map(id => `<button class="secondary" data-action="recommend-stall" data-id="${id}">Recommend ${products[id].name} · ${money(marketShelfPrice(id))}</button>`).join('')}</div>`
      : '<p class="intro">There’s no suitable substitute on the counter.</p>'}
    <div class="actions">
      <button class="secondary" data-action="hold-stall" ${marketReadyToSell(market) ? '' : 'disabled'}>Set aside for pickup</button>
    </div></section>`;
}

function stallLayoutView(market) {
  const selected = market.items[marketArrangeSlot];
  return `<div class="stall-layout">
    <p class="intro">${marketArrangeSlot === null ? 'Tap a grocery on the counter to move it, or pick an empty slot before packing.'
      : Number.isInteger(selected) ? products[selected].name + ' selected. Tap another slot to move or swap it.'
        : 'Slot ' + (marketArrangeSlot + 1) + ' selected. Use a Pack button below to fill it.'}</p>
    <div class="actions"><button class="secondary" data-action="feature-stall" ${Number.isInteger(selected) ? '' : 'disabled'}>
      ${Number.isInteger(selected) && market.front === selected ? 'Clear featured item' : 'Feature selected item'}</button>
      <button class="secondary" data-action="return-stall-slot" ${Number.isInteger(selected) ? '' : 'disabled'}>Return selected item</button></div>
    <div class="stall-feature-controls" role="group" aria-label="Featured display position"><span>Featured display</span>
      ${stallFeatureSpots.map(([label], index) => `<button class="secondary" data-action="stall-front-spot" data-id="${index}"
        aria-pressed="${index === (market.frontSpot ?? 1)}">${label}</button>`).join('')}</div>
  </div>`;
}

function stallSetupView(market) {
  const setup = state.stallSetups[market.venue];
  const savedCount = setup ? stallStock(setup).length : 0;
  const ready = setup ? stallStock(planStallSetup(market, setup)).length : 0;
  const featured = Number.isInteger(setup?.front) ? products[setup.front].name : '';
  return `<section class="stall-setup" aria-label="Saved weekend setup">
    <h3>Saved weekend setup</h3>
    ${setup ? `<p class="intro">${ready} of ${savedCount} saved groceries available${featured ? ' · Featured ' + featured : ''}.</p>
      <p class="intro">Loading restores your saved arrangement. Unavailable groceries leave empty slots.</p>`
      : '<p class="intro">Save groceries, decorations, and the featured display to reuse at this venue.</p>'}
    <div class="actions">
      ${setup ? `<button class="secondary" data-action="show-stall-preview" aria-pressed="${previewStallSetup}">${previewStallSetup ? 'Close preview' : 'Preview saved setup'}</button>
        <button class="secondary" data-action="load-stall-setup">Load setup</button>` : ''}
      <button class="secondary" data-action="save-stall-setup">${setup ? 'Update saved setup' : 'Save current setup'}</button>
    </div></section>`;
}

function marketScenery(venue) {
  const details = {
    green: '<i class="market-tree"></i><i class="market-picnic"></i><i class="market-bunting"></i><i class="market-meadow"></i>',
    river: '<i class="market-water"></i><i class="market-planks"></i><i class="market-boat"></i><i class="market-reeds"></i>',
    square: '<i class="market-shops"></i><i class="market-fountain"></i><i class="market-banners"></i><i class="market-lanterns"></i>',
  };
  return `<div class="market-scenery" aria-hidden="true">${details[venue.color]}</div>`;
}

function hasVenuePostcard(index) {
  return state.venueWeekends[index] > 0 ||
    state.scrapbook.some(memory => memory.kind === 'market' && memory.venue === index && memory.completed);
}

function postcardArt(index, placement = '') {
  const venue = weekendVenues[index];
  return venue ? `<div class="venue-postcard postcard-${venue.color} ${placement}" role="img" aria-label="${venue.name} postcard">
    ${marketScenery(venue)}<span class="postcard-stamp" aria-hidden="true"></span>
  </div>` : '';
}

function renderRegisterPostcard() {
  const display = document.querySelector('#register-postcard');
  const index = state.postcardDisplays.register;
  if (display.dataset.venue === String(index)) return;
  display.dataset.venue = String(index);
  display.innerHTML = postcardArt(index);
}

function displayPostcard(index, location) {
  if (!weekendVenues[index] || !hasVenuePostcard(index)) return '';
  const displays = state.postcardDisplays;
  const name = weekendVenues[index].name + ' postcard';
  const spot = location === 'register' ? 'the register' : 'the storefront window';
  if (displays[location] === index) {
    displays[location] = null;
    return name + ' taken down from ' + spot + '.';
  }
  const other = location === 'register' ? 'storefront' : 'register';
  if (displays[other] === index) displays[other] = null;
  displays[location] = index;
  return name + ' displayed by ' + spot + '.';
}

function stallPhoto(market) {
  return {
    items: Array.from({length: stallCapacity()}, (_, index) => market.items[index] ?? null),
    front: market.front, frontSpot: market.frontSpot ?? 1, look: currentGrocerLook().key,
    canopy: Boolean(state.stallUpgrades.canopy), flowers: Boolean(state.stallUpgrades.flowers),
    placements: {...state.marketDecor[market.venue]},
  };
}

function stallScene(venue, photo, {actors = '', editingStock = false, editingDecor = false} = {}) {
  const look = grocerLooks.find(option => option.key === photo.look) ?? grocerLooks[0];
  const frontSlot = Number.isInteger(photo.front) ? photo.items.indexOf(photo.front) : -1;
  const slotArt = photo.items.map((id, index) => {
    const item = products[id];
    const artwork = item ? productShape(id) : '';
    const featured = frontSlot === index ? ' is-featured' : '';
    const label = 'Slot ' + (index + 1) + ', ' + (item?.name ?? 'empty') + (featured ? ', featured item' : '');
    return editingStock ? `<button class="market-product-slot${featured}" type="button" data-action="stall-slot" data-id="${index}"
      aria-pressed="${marketArrangeSlot === index}" aria-label="${label}" title="${label}">${artwork}
      <span aria-hidden="true">${item ? featured ? '★' : '' : '+'}</span></button>`
      : `<span class="market-product-slot${featured}"${item ? ' title="' + item.name + '"' : ''}>${artwork}</span>`;
  }).join('');
  return `<div class="market-scene market-${venue.color}${photo.canopy ? ' stall-canopy' : ''}${photo.flowers ? ' stall-flowers' : ''}" style="--stall-walk-duration:${stallWalkDuration}ms">
    ${marketScenery(venue)}
    <span class="market-path"></span><span class="market-tent"></span>
    ${marketActor({name: 'You', ...look}, 'market-player', look.key)}
    <div class="market-counter" role="group" aria-label="${editingStock ? 'Counter slots' : 'Counter display'}" style="--stall-columns:${Math.max(1, Math.ceil(photo.items.length / 2))}">
      ${slotArt}</div>
    ${frontSlot >= 0 ? `<div class="market-front" style="--front-x:${stallFeatureSpots[photo.frontSpot ?? 1]?.[1] ?? 50}%" title="Featured ${products[photo.front].name}" aria-hidden="true">${productShape(photo.front)}</div>` : ''}
    ${actors}
    ${editingDecor ? stallDecorationSlots(photo.placements) : decorationScene(stallDecor, photo.placements, null, 'stall-decor-place')}</div>`;
}

function stallDecorationSlots(placements) {
  return stallDecor.spots.map(([name, x, y], index) => {
    const kind = placements[index];
    const label = name + (kind ? ', ' + decorNames[kind] : ', empty');
    return `<button type="button" class="scene-decoration stall-decor-spot${kind ? ' occupied' : ''}" style="--decor-x:${x}%;--decor-y:${y}%"
      data-action="stall-decor-place" data-id="${index}" aria-label="${label}" aria-pressed="${stallDecorSource === index}" title="${label}"
      ${!kind && stallDecorSource === null && !stallDecorTool ? 'disabled' : ''}>${kind ? decorationMark(kind) : '+'}</button>`;
  }).join('');
}

function stallDecorationPanel() {
  return `<div class="stall-layout">
    <p class="intro">${stallDecorTool ? 'Choose a spot for the ' + decorNames[stallDecorTool] + '.'
      : stallDecorSource !== null ? 'Tap a destination to move or swap the selected decoration.'
        : 'Pick a decoration below to place it, or tap an existing decoration to move it.'}</p>
    <div class="actions">
      <button class="secondary" data-action="stall-decor-move" aria-pressed="${!stallDecorTool}">Move existing</button>
      <button class="secondary" data-action="remove-stall-decor" ${stallDecorSource === null ? 'disabled' : ''}>Remove selected</button>
    </div>${decorationPalette(stallDecor, stallDecorTool, 'stall-decor-tool')}
  </div>`;
}
function marketActivityView(market) {
  const activity = weekendVenues[market.venue].activity;
  const track = market.activity;
  return `<div class="note market-activity"><strong>${activity.name}</strong><small>${activity.detail} · Reward ${money(activity.reward)}</small>
    ${track ? `<small>${track.paid ? 'Completed and paid' : track.count + '/' + activity.goal + (market.stage === 'done' ? ' · This visit ended' : '')}</small>`
      : market.stage === 'setup' ? '<button class="secondary" data-action="accept-activity">Join activity</button>' : ''}</div>`;
}

function tradeSummary({give, units, receive, quantity}) {
  return `Give ${units} × ${products[give].name} · Get ${quantity} × ${products[receive].name}`;
}

function vendorTradeIssue(trade) {
  if (!productAvailable(trade.receive)) return 'Requires an unlocked item and a suitable shop display.';
  const stock = availableRoomStock(trade.give);
  return stock < trade.units ? `Only ${stock} in the stockroom.` : '';
}

function vendorTradesView(venue, market) {
  if (market.stage !== 'done' || !market.visited) return '';
  const completed = venue.trades[market.vendorTrade];
  if (!completed && (state.phase !== 'close' || market.closedDay !== state.day)) return '';
  return `<section class="vendor-trades" aria-label="Vendor trades">
    <h3>Trade with ${venue.vendor}</h3>
    ${completed ? `<p class="note"><strong>Trade complete</strong><small>${tradeSummary(completed)} · Delivered to the stockroom</small></p>`
      : `<p class="intro">Make one optional swap before the next shop day. Trades use stockroom goods.</p>
        <ul class="catalog">${venue.trades.map((trade, index) => {
          const issue = vendorTradeIssue(trade);
          return `<li class="catalog-row upgrade-row">
            <span><strong>${tradeSummary(trade)}</strong><small>${issue || `${availableRoomStock(trade.give)} available to trade · ${availableRoomStock(trade.receive)} in the stockroom`}</small></span>
            <button class="secondary" data-action="vendor-trade" data-id="${index}" aria-label="Trade. ${tradeSummary(trade)}" ${issue ? 'disabled' : ''}>Swap</button></li>`;
        }).join('')}</ul>`}
  </section>`;
}

function makeVendorTrade(index) {
  const market = currentWeekend();
  const trade = weekendVenues[market?.venue]?.trades[index];
  if (state.phase !== 'close' || market?.stage !== 'done' || !market.visited ||
      market.closedDay !== state.day || market.vendorTrade !== undefined || !trade || vendorTradeIssue(trade)) return '';
  const {give, units, receive, quantity} = trade;
  let cost = 0;
  for (let unit = 0; unit < units; unit++) cost += consumeUnitCost(give);
  state.delivery[give] -= units;
  state.delivery[receive] += quantity;
  const base = Math.floor(cost / quantity);
  const extra = cost % quantity;
  for (let unit = 0; unit < quantity; unit++) addPurchaseCost(receive, base + Number(unit < extra));
  market.vendorTrade = index;
  const memory = state.scrapbook.find(entry => entry.kind === 'market' && entry.day === state.day && entry.venue === market.venue);
  if (memory) memory.vendorTrade = index;
  return `Trade complete. ${quantity} × ${products[receive].name} delivered to the stockroom.`;
}

function marketView() {
  const market = currentWeekend();
  const venue = weekendVenues[market?.venue];
  const gear = stallUpgrades.map((upgrade, index) => {
    const count = state.stallUpgrades[upgrade.key] ?? 0;
    const available = count < upgrade.limit && state.phase === 'close' && market?.stage !== 'open' && state.wallet >= upgrade.price;
    return `<li class="catalog-row upgrade-row"><span><strong>${upgrade.name} · ${count}/${upgrade.limit}</strong><small>${upgrade.description}</small></span>
      <button class="secondary" data-action="stall-upgrade" data-id="${index}" ${available ? '' : 'disabled'}>${money(upgrade.price)}</button></li>`;
  }).join('');
  const heading = '<h2 id="dialog-title">Weekend markets</h2>';
  if (ledgerLevel() < 3) return heading + '<p class="intro">Unlock Market landmark in the Shop Ledger to run a stall.</p><button class="secondary" data-action="ledger">Shop ledger</button>';
  const feedback = marketFeedback ? `<p class="catalog-message" role="status">${escapeText(marketFeedback)}</p>` : '';
  const holds = state.stallHolds.length ? `<p class="note"><strong>Reserved for shop pickup</strong><small>${state.stallHolds.map(hold =>
    neighbors[hold.shopper].name + ' · ' + products[hold.id].name + ' · Day ' + hold.day).join(' / ')}</small></p>` : '';
  if (!market) {
    const {active, markup} = panelNavigation('market-venues', [['venues', 'Venues'], ['gear', 'Stall upgrades']], 'Market sections');
    const venues = `<p class="intro">Choose one venue after closing on Day 6 or 7 of each week.</p>
      <ul class="catalog">${weekendVenues.map((place, index) => {
      const unlocked = venueUnlocked(index);
      return `<li class="catalog-row venue-row">
        <span class="venue-swatch venue-${place.color}" aria-hidden="true"></span>
        <span><strong>${place.name}</strong><small>${place.categories.join(' · ')} · ${place.visitors} shoppers${!unlocked && place.fee ? ' · ' + money(place.fee) + ' entry' : ''}</small>${venueUnlockProgress(index)}</span>
        <button class="secondary" data-action="join-market" data-id="${index}" ${unlocked && canJoinWeekend() && state.wallet >= place.fee ? '' : 'disabled'}>${unlocked ? place.fee ? 'Join · ' + money(place.fee) : 'Join free' : 'Locked'}</button></li>`;
    }).join('')}</ul>
      <p class="intro">Stay for all visitors and make at least one sale to earn that venue’s postcard.</p>${holds}`;
    return heading + markup + feedback + `<div id="dialog-panel">${active === 'gear' ? `<ul class="catalog">${gear}</ul>` : venues}</div>`;
  }
  if (market.stage === 'setup') return heading + marketSetupView(venue, market, feedback, gear);
  const request = market.request;
  const waiting = request && marketArrival === request;
  const walking = request && marketWalking === request;
  const remark = waiting ? marketRemark(market) : '';
  const customer = request && neighbors[request.shopper];
  const bundle = waiting ? stallContestBundle(market) : null;
  const actors = (marketDeparture ? marketActor(neighbors[marketDeparture.shopper], 'market-leaving') : '') +
    (waiting || walking ? marketActor(customer, 'market-guest' + (walking ? ' market-entering' : ''), '', remark) : '');
  const memory = market.stage === 'done' && state.scrapbook.find(entry => entry.kind === 'market' && entry.day === market.closedDay && entry.venue === market.venue);
  const scene = stallScene(venue, memory?.photo ?? stallPhoto(market), {actors});
  const status = market.stage === 'open' ? `<p class="intro">Visitor ${market.visited + 1} of ${marketVisitorCount(market)} · Sales ${money(market.revenue)}</p>
      ${waiting ? `<p class="note"><strong>${customer.name} · ${personalityFor(request.shopper).name}</strong><small>Looking for ${products[request.id].name}${request.dayOld ? ' (day-old)' : ''} · ${money(request.price)}${market.items.includes(request.id) ? marketReadyToSell(market) ? '' : ' · Above budget for this item' : ' · Out of stock'}${request.noticedDisplay ? ' · Spotted the front display' : ''}</small></p>
      ${marketTalkOpen ? marketTalkView(market) : ''}
      <div class="actions"><button class="primary" data-action="sell-stall" ${marketReadyToSell(market) ? '' : 'disabled'}>Sell item</button>
        ${bundle ? `<button class="secondary" data-action="sell-stall-bundle">Sell ${escapeText(bundle.name)} · ${money(bundle.price)}</button>` : ''}
        <button class="secondary" data-action="sample-stall" ${request.sampled !== undefined || !market.items.includes(request.id) ? 'disabled' : ''}
          title="Use one item to give this shopper a taste. They may mention it on a later visit.">Offer sample · uses 1</button>
        <button class="secondary" data-action="pass-stall">Let shopper pass</button></div>` : `<p class="intro">${walking ? 'A shopper is walking up to your stall.' : 'Waiting for the next shopper.'}</p>`}
      <div class="actions"><button class="secondary" data-action="close-stall">Pack up for the week</button></div>`
      : `<p class="note"><strong>${market.completed === false ? 'Stall packed up' : 'Market complete'} · ${market.sold} sales</strong><small>Sales ${money(market.revenue)} · Entry fee ${money(venue.fee)} · Profit ${money(market.revenue - market.cost - venue.fee)}. Leftover stock is back in the stockroom.</small></p>
        ${market.completed ? '<p class="intro">This venue’s postcard is in your scrapbook.</p>' : ''}
        <button class="secondary" data-action="scrapbook">Shop scrapbook</button>
        ${vendorTradesView(venue, market)}`;
  const next = market.venue + 1;
  const unlock = venueUnlockProgress(next);
  const camera = market.stage === 'done' ? '' : '<div class="actions"><button class="secondary" data-action="open-photo">Photo mode</button></div>';
  return heading + `<h3>${venue.name}</h3>${scene}${camera}${feedback}${status}
    <details class="market-extra"><summary>Activity${market.stage === 'done' ? ' and upgrades' : ''}</summary>${marketActivityView(market)}
      ${market.stage === 'done' ? `<h3>Stall upgrades</h3><ul class="catalog">${gear}</ul>` : ''}</details>
    ${holds}${unlock ? `<p class="note"><strong>${weekendVenues[next].name}</strong>${unlock}</p>` : ''}`;
}

function marketSetupView(venue, market, feedback, gear) {
  const packed = stallStock(market);
  const {active, markup} = panelNavigation('market-setup', [['stock', 'Stock'], ['decor', 'Decorations'], ['presets', 'Saved setups'], ['extras', 'Activity & upgrades']], 'Stall setup sections');
  const saved = active === 'presets' && previewStallSetup ? state.stallSetups[market.venue] : null;
  const photo = stallPhoto(market);
  const plan = saved ? planStallSetup(market, saved) : null;
  if (plan) {
    Object.assign(photo, plan, {items: Array.from({length: stallCapacity()}, (_, slot) => plan.items[slot] ?? null),
      frontSpot: saved.frontSpot ?? 1, placements: saved.placements ?? photo.placements});
  }
  const scene = stallScene(venue, photo, {editingStock: active === 'stock', editingDecor: active === 'decor'});
  const missing = saved ? saved.items.flatMap((item, slot) => Number.isInteger(item) && plan.items[slot] == null
    ? ['Slot ' + (slot + 1) + ' · ' + products[item].name] : []) : [];
  const panes = {
    stock: () => stallLayoutView(market) + stallStockList(venue, packed),
    decor: stallDecorationPanel,
    presets: () => stallSetupView(market),
    extras: () => marketActivityView(market) + `<h3>Stall upgrades</h3><ul class="catalog">${gear}</ul>
      <details class="market-extra"><summary>Pack up before opening</summary><p class="intro">Return the packed groceries to the stockroom and end this weekend’s visit.</p>
      <button class="secondary" data-action="close-stall">End weekend visit</button></details>`,
  };
  return `<div class="market-setup-bar"><div><h3>${venue.name}</h3><p class="intro">${packed.length}/${stallCapacity()} groceries packed</p></div>
      <div class="actions"><button class="secondary" data-action="undo-stall" ${stallUndo.length ? '' : 'disabled'}>Undo</button>
      <button class="secondary" data-action="open-photo">Photo mode</button>
      <button class="primary" data-action="open-stall" ${packed.length ? '' : 'disabled'}>Open stall</button></div></div>
    ${markup}<div id="dialog-panel">${plan ? '<p class="note"><strong>Saved setup preview</strong><small>The stockroom is unchanged until you load.</small></p>' : ''}
    ${scene}${missing.length ? `<p class="intro"><strong>Slots that will stay empty</strong> · ${missing.join(' / ')}</p>` : ''}
    ${feedback}${panes[active]()}</div>`;
}

function stallStockList(venue, packed) {
  const options = products.flatMap((product, id) => {
    const room = availableRoomStock(id);
    const count = packed.filter(item => item === id).length;
    if (!room && !count) return [];
    const favorite = venue.categories.includes(categoryFor(id));
    return [{favorite, markup: `<li class="catalog-row stall-stock-row">
      <span class="catalog-icon" aria-hidden="true">${productShape(id)}</span><span><strong>${product.name}</strong>
      <small>${count} packed · ${room} in stockroom${favorite ? ' · Venue favorite' : ''}</small></span>
      <div class="fixture-actions"><button class="secondary" data-action="pack-stall" data-id="${id}" aria-label="Pack ${product.name}"
        ${packed.length >= stallCapacity() || room <= 0 ? 'disabled' : ''}>Pack</button>
      <button class="secondary" data-action="unpack-stall" data-id="${id}" aria-label="Return one ${product.name}" title="Return one to stockroom"
        ${count ? '' : 'disabled'}>−</button></div></li>`}];
  }).sort((a, b) => Number(b.favorite) - Number(a.favorite));
  return `<h3>Stockroom</h3>${options.length ? `<ul class="catalog stall-stock-list">${options.map(entry => entry.markup).join('')}</ul>`
    : '<p class="intro">Order groceries from Suppliers to stock your stall.</p>'}`;
}

function calendarView() {
  const firstDay = planningDay();
  const today = eventFor(state.day);
  const rows = Array.from({length: 7}, (_, offset) => {
    const day = firstDay + offset;
    const event = eventFor(day);
    return `<li class="${event ? 'calendar-event' : ''}"><strong>Day ${day}${day === state.day ? ' · Today' : ''}</strong>
      <span>${event ? `<strong>${event.name}</strong><small>${event.note} Look for demand for ${event.items.map(id => products[id].name).join(', ')}.</small>` : 'Regular shift'}</span></li>`;
  }).join('');
  return `<h2 id="dialog-title">Neighborhood calendar</h2>
    ${today ? eventPicture(today) + `<p class="intro"><strong>${today.name} · Day ${state.day}</strong> ${today.note}</p>` : ''}
    <ol class="market-calendar">${rows}</ol>
    <button class="secondary" data-action="quests">Weekly quests</button>`;
}

function questsView() {
  const quest = weeklyQuestFor(state.day);
  const progress = currentQuestProgress();
  const history = [...state.questHistory].reverse().map(entry => {
    const past = weeklyQuests[entry.week % weeklyQuests.length];
    return `<li class="note"><strong>${past.name}</strong>
      <small>Week ${entry.week + 1} · ${entry.paid ? 'Completed · ' + money(past.reward) + ' earned' : 'Ended · ' + entry.count + '/' + past.goal}</small></li>`;
  }).join('');
  const {active, markup} = panelNavigation('quests', [['week', 'This week'], ['history', 'History']], 'Quest sections');
  const head = `<h2 id="dialog-title">Weekly quests</h2>${markup}`;
  if (active === 'history') return head + `<div id="dialog-panel">${history ? `<ul class="catalog quest-history">${history}</ul>`
    : '<p class="intro">Accepted quests appear here after the week ends.</p>'}</div>`;
  return head + `<div id="dialog-panel">
    ${weeklyQuestsUnlocked() || progress ? `<p class="note"><strong>${quest.name}</strong><small>
      ${quest.description} by the end of Day ${(gameWeek(state.day) + 1) * 7} · Reward ${money(quest.reward)}
      ${progress ? ' · ' + (progress.paid ? 'Completed and paid' : progress.count + '/' + quest.goal) : ''}</small></p>
      ${progress ? `<progress class="quest-progress" aria-label="Weekly quest progress" max="${quest.goal}" value="${progress.count}"></progress>`
        : state.phase === 'close' && state.day % 7 === 0 ? '<p class="intro">A new quest arrives tomorrow.</p>'
        : '<button class="primary" data-action="accept-weekly">Accept quest</button>'}`
      : '<p class="note">Your first quest unlocks on Day 6.</p>'}
    </div>`;
}

function eventMemory(shift, featured = null) {
  return {
    kind: 'event', day: shift.day, visitors: shift.visitors,
    buyers: shift.visitors - shift.walkouts, revenue: shift.revenue, featured,
  };
}

function recordWeeklyPostcard(shift) {
  if (shift.day % 7 !== 0 || state.scrapbook.some(memory => memory.kind === 'week' && memory.day === shift.day)) return;
  const shifts = state.shiftJournal.filter(entry => gameWeek(entry.day) === gameWeek(shift.day));
  const totals = products.map(() => 0);
  for (const entry of shifts) {
    for (const [id, units] of (entry.unitsSold ?? []).entries()) totals[id] += units;
  }
  const units = Math.max(...totals);
  const memorable = shifts.findLast(entry => entry.storyVisitor != null)?.storyVisitor ??
    state.recentShopperRemarks.find(remark => gameWeek(remark.day) === gameWeek(shift.day))?.index ??
    shifts.findLast(entry => entry.lastBuyer != null)?.lastBuyer ?? null;
  const highlight = shifts.findLast(entry => entry.community === 'fulfilled') ??
    shifts.findLast(entry => entry.event && entry.revenue > 0) ??
    shifts.reduce((best, entry) => entry.revenue > best.revenue ? entry : best, shifts[0]);
  state.scrapbook.push({kind: 'week', day: shift.day, seller: units ? {id: totals.indexOf(units), units} : null,
    visitor: memorable, highlightDay: highlight.day, highlightRevenue: highlight.revenue,
    highlightKind: highlight.community === 'fulfilled' ? 'community' : highlight.event && highlight.revenue > 0 ? 'event' : 'sales'});
}

function weeklyPostcard(memory) {
  const week = gameWeek(memory.day) + 1;
  const seller = memory.seller && products[memory.seller.id];
  const visitor = neighbors[memory.visitor];
  const profile = visitor && regularProfiles[visitor.name];
  const highlight = memory.highlightKind === 'community' ? 'Filled a community order'
    : memory.highlightKind === 'event' ? eventFor(memory.highlightDay)?.name : 'Best sales day';
  return `<li><figure class="scrapbook-page weekly-postcard">
    <div class="weekly-postcard-art" aria-hidden="true">${seller ? `<span class="catalog-icon">${productShape(memory.seller.id)}</span>` : ''}
      ${profile ? portraitView(profile) : ''}</div>
    <figcaption><small>Days ${memory.day - 6}–${memory.day}</small><h3>Week ${week} postcard</h3>
      ${seller ? `<p><strong>Best seller</strong> · ${seller.name} × ${memory.seller.units}</p>` : ''}
      ${visitor ? `<p><strong>Memorable visitor</strong> · ${visitor.name}</p>` : ''}
      <p><strong>Highlight</strong> · ${highlight || 'Market day'} on Day ${memory.highlightDay}${memory.highlightKind === 'sales' ? ' · ' + money(memory.highlightRevenue) : ''}</p>
    </figcaption></figure></li>`;
}

function photoFrame(memory) {
  const scene = memory.source === 'market' ? stallScene(weekendVenues[memory.venue], memory.scene)
    : storefrontScene(memory.scene, null, true);
  return `<div class="shop-photo-frame" data-frame="${memory.frame}" data-weather="${memory.weather}">
    <div class="shop-photo-scene">${scene}</div></div>`;
}

function photoCaption(memory) {
  return 'Day ' + memory.day + (memory.time ? ' · ' + memory.time : '') + ' · ' + weatherTypes[memory.weather].label;
}

function photoTitle(memory) {
  return memory.source === 'market' ? weekendVenues[memory.venue].name : memory.scene.name;
}

function photoView() {
  if (!photoDraft) return '<h2 id="dialog-title">Photo mode</h2>';
  const {memory} = photoDraft;
  const saved = photoAlreadySaved(memory);
  return `<h2 id="dialog-title">Photo mode</h2>
    <p class="intro">${escapeText(photoTitle(memory))} · ${photoCaption(memory)}</p>
    ${photoFrame(memory)}
    <div class="actions" role="group" aria-label="Framing">
      <button class="secondary" data-action="photo-wide" aria-pressed="${memory.frame === 'wide'}">Wide view</button>
      <button class="secondary" data-action="photo-close" aria-pressed="${memory.frame === 'close'}">Close-up</button>
    </div>
    <div class="actions">
      <button class="primary" data-action="photo-save" ${saved ? 'disabled' : ''}>${saved ? 'Saved to scrapbook' : 'Save to scrapbook'}</button>
      <button class="secondary" data-action="${memory.source}">Back to ${memory.source === 'market' ? 'stall' : 'storefront'}</button>
      <button class="secondary" data-action="scrapbook">Open scrapbook</button>
    </div>`;
}

function photoAlreadySaved(memory) {
  const snapshot = JSON.stringify(memory);
  return state.scrapbook.some(entry => entry.kind === 'photo' && JSON.stringify(entry) === snapshot);
}

function startPhoto(trigger) {
  const source = dialogView;
  const weather = weatherForDay(state.day);
  const base = {kind: 'photo', day: state.day, source, weather, frame: 'wide'};
  if (source === 'storefront') {
    photoDraft = {memory: {...base, time: shopTime(), scene: storefrontSnapshot()}};
  } else if (source === 'market') {
    const market = currentWeekend();
    if (!market || market.stage === 'done') return;
    photoDraft = {memory: {...base, venue: market.venue, scene: stallPhoto(market)}};
  } else return;
  showView('photo', trigger);
}

function postcardCollectionView() {
  const collected = weekendVenues.flatMap((venue, index) => hasVenuePostcard(index) ? [`<li class="postcard-entry">
    ${postcardArt(index, 'postcard-preview')}
    <strong>${venue.name}</strong>
    <div class="postcard-placements" role="group" aria-label="Display ${venue.name} postcard">
      <button class="secondary" data-action="postcard-register" data-id="${index}" aria-pressed="${state.postcardDisplays.register === index}">Register</button>
      <button class="secondary" data-action="postcard-storefront" data-id="${index}" aria-pressed="${state.postcardDisplays.storefront === index}">Storefront</button>
    </div></li>`] : []);
  return `<section class="postcard-collection" aria-labelledby="postcard-title">
    <h3 id="postcard-title">Venue postcards · ${collected.length}/${weekendVenues.length}</h3>
    ${collected.length ? `<p class="intro">Choose a spot to display a postcard. Tap its selected spot to take it down.</p>
      <ul class="postcard-list">${collected.join('')}</ul>` : '<p class="intro">Complete a weekend market to collect its postcard.</p>'}
  </section>`;
}

function scrapbookView() {
  const {active, markup} = panelNavigation('scrapbook', [['memories', 'Memories'], ['photos', 'Photos'], ['venues', 'Venue postcards']], 'Scrapbook sections');
  const heading = '<h2 id="dialog-title">Shop scrapbook</h2>' + markup;
  if (active === 'venues') return heading + `<div id="dialog-panel">${postcardCollectionView()}
    <button class="secondary" data-action="market">Weekend markets</button></div>`;
  const photos = active === 'photos';
  const gallery = state.scrapbook.filter(memory => (memory.kind === 'photo') === photos);
  const message = photos ? 'Open Photo mode at the storefront or a weekend stall to take a picture.'
    : 'Weekly postcards arrive at the end of each week. Event and market memories also appear here.';

  const memories = gallery.reverse().map(memory => {
    if (memory.kind === 'week') return weeklyPostcard(memory);
    if (memory.kind === 'photo') return `<li><figure class="scrapbook-page">
      ${photoFrame(memory)}<figcaption><small>${photoCaption(memory)}</small>
      <h3>${escapeText(photoTitle(memory))}</h3></figcaption></figure></li>`;
    const venue = weekendVenues[memory.venue];
    const event = memory.kind === 'event' ? eventFor(memory.day) : null;
    const title = event ? event.name : venue.name;
    const picture = event ? eventPicture(event) : stallScene(venue, memory.photo);
    const stats = event
      ? `${memory.buyers} of ${memory.visitors} neighbors bought groceries · ${money(memory.revenue)} in sales`
      : `${memory.visitors} shoppers · ${memory.sales} sales · ${money(memory.revenue)}`;
    const detail = event
      ? memory.featured ? `Event best seller · ${products[memory.featured.id].name} × ${memory.featured.units}` : ''
      : [memory.completed ? 'Market complete' : 'Stall packed up', memory.activity ? venue.activity.name + ' complete' : ''].filter(Boolean).join(' · ');
    const trade = venue?.trades[memory.vendorTrade];
    return `<li><figure class="scrapbook-page">
      <div class="scrapbook-photo" aria-hidden="true">${picture}</div>
      <figcaption><small>Day ${memory.day} · ${event ? 'Neighborhood event' : 'Weekend market'}</small>
        <h3>${title}</h3><p>${stats}</p>${detail ? `<p>${detail}</p>` : ''}
        ${trade ? `<p>Vendor trade · ${tradeSummary(trade)}</p>` : ''}
      </figcaption></figure></li>`;
  }).join('');
  return heading + `<div id="dialog-panel">${photos ? '<div class="actions"><button class="secondary" data-action="storefront">Visit storefront</button><button class="secondary" data-action="market">Weekend markets</button></div>' : ''}
    ${memories ? `<ul class="scrapbook-pages">${memories}</ul>` : `<p class="intro">${message}</p>`}</div>`;
}

function escapeText(value) {
  return value.replace(/[&<>]/g, char => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'}[char]));
}

function bundleDraftFromOffer() {
  const offer = state.bundleOffer;
  return offer ? {name: offer.name, price: (offer.price / 100).toFixed(2), items: [...offer.items]}
    : {name: '', price: '', items: []};
}

function readBundleDraft(form) {
  const fields = form.elements;
  return {
    name: fields.bundleName.value,
    price: fields.bundlePrice.value,
    items: ['first', 'second', 'third'].map(key => fields[key].value === '' ? null : Number(fields[key].value)),
  };
}

function bundlesView() {
  const active = state.bundleOffer;
  const draft = bundleDraft ?? bundleDraftFromOffer();
  const options = products.flatMap((product, id) => productAvailable(id) || draft.items.includes(id) ? [id] : []);
  const live = state.phase === 'open';
  const bundleStatus = active && active.items.every(id => stockOnShelves(id) > 0)
    ? 'All ingredients on display.' : 'Display every ingredient to start selling.';
  return `<h2 id="dialog-title">Custom bundles</h2>
    <p class="intro">Offer two or three different groceries for less than their combined shelf price. Interested shoppers may choose the bundle when every item is on display.</p>
    ${active ? `<p class="note"><strong>${escapeText(active.name)} · ${money(active.price)}</strong>
      <small>${active.items.map(id => products[id].name).join(' · ')}. ${bundleStatus}</small></p>` : ''}
    ${live ? '<p class="intro">Edit your offer after closing or before opening.</p>' : `<form id="bundle-entry" class="bundle-form">
      <label>Bundle name<input id="bundle-name" name="bundleName" maxlength="28" autocomplete="off" required></label>
      ${['first', 'second', 'third'].map((key, index) => `<label>${index === 2 ? 'Third grocery (optional)' : 'Grocery ' + (index + 1)}
        <select name="${key}" ${index < 2 ? 'required' : ''}><option value="">Choose a grocery</option>
        ${options.map(id => `<option value="${id}"${id === draft.items[index] ? ' selected' : ''}>${products[id].name} · ${money(priceForOpening(id))}</option>`).join('')}</select></label>`).join('')}
      <label>Bundle price ($)<input id="bundle-price" name="bundlePrice" inputmode="decimal" maxlength="8" required></label>
      ${bundleFeedback ? `<p class="feedback" role="status">${bundleFeedback}</p>` : ''}
      <div class="actions"><button class="primary" type="submit">Save bundle</button>
      ${active ? '<button class="secondary" type="button" data-action="clear-bundle">Remove offer</button>' : ''}</div>
    </form>`}`;
}

function specialtyAvailable(option) {
  return !option.category || (state.departmentPoints[option.category] ?? 0) >= specialtyReputation;
}

function specialtiesView() {
  return `<h2 id="dialog-title">Shop specialties</h2>
    <p class="intro">Earn ${specialtyReputation} reputation points in a department to unlock its specialty. Choose one before opening.</p>
    <ul class="catalog">${specialties.map((option, index) => {
      const active = state.specialty === option.key;
      const available = specialtyAvailable(option);
      return `<li class="catalog-row upgrade-row"><span><strong>${option.name}</strong><small>${option.description}
        ${available ? '' : ' · ' + (state.departmentPoints[option.category] ?? 0) + '/' + specialtyReputation + ' ' + option.category + ' points'}</small></span>
        <button class="secondary" data-action="specialize" data-id="${index}" aria-pressed="${active}"
        ${!available || active || state.phase === 'open' ? 'disabled' : ''}>${active ? 'Active' : available ? 'Choose' : 'Locked'}</button></li>`;
    }).join('')}</ul>`;
}

function featuredThemesForDay(day) {
  const first = (day - 1) % featureThemes.length;
  return [first, (first + 1) % featureThemes.length];
}

function setDisplayTheme(index, theme) {
  const day = planningDay();
  const fixture = state.fixtures[index];
  if (state.phase === 'open' || fixture?.kind !== 'table' || fixture.spot === null ||
      !featuredThemesForDay(day).includes(theme)) return false;
  const active = featuresFor(day);
  if (active.length >= (ledgerLevel() >= 1 ? 2 : 1) && !active.some(feature => feature.fixture === index)) {
    if (ledgerLevel() >= 1) return false;
    state.features = state.features.filter(feature => feature.day !== day);
  }
  state.features = state.features.filter(feature => feature.day !== day || feature.fixture !== index);
  state.features.push({day, fixture: index, theme, picked: {}});
  return true;
}

function displayPresetStock(index) {
  const fixture = state.fixtures[index];
  const preset = state.displayPresets[index];
  const current = countItems(fixture.items);
  const remaining = {};
  return preset.items.slice(0, capacityFor(fixture.kind)).filter(id => {
    if (!canDisplay(fixture.kind, id) || !productAvailable(id, planningDay())) return false;
    const stock = remaining[id] ?? (availableRoomStock(id) + (current[id] ?? 0));
    if (stock <= 0) return false;
    remaining[id] = stock - 1;
    return true;
  });
}

function displayPresetView(index) {
  const fixture = state.fixtures[index];
  const preset = state.displayPresets[index];
  const editable = state.phase !== 'open';
  const available = preset ? displayPresetStock(index).length : 0;
  const title = Number.isInteger(preset?.theme) ? featureThemes[preset.theme].name : 'Stock layout';
  return `${preset ? `<small>Saved · ${title} · ${available}/${preset.items.length} groceries available</small>` : ''}
    <div class="actions">
      <button class="secondary" data-action="save-display-preset" data-id="${index}" ${editable && fixture.items.length ? '' : 'disabled'}>${preset ? 'Update preset' : 'Save preset'}</button>
      ${preset ? `<button class="secondary" data-action="load-display-preset" data-id="${index}" ${canFillFromStockroom() && available ? '' : 'disabled'}>Load preset</button>` : ''}
    </div>`;
}

function featuresView() {
  const day = planningDay();
  const active = featuresFor(day);
  const live = state.phase === 'open';
  const choices = featuredThemesForDay(day);
  const themeNotes = choices.map(index => `<p class="note"><strong>${featureThemes[index].name}</strong>
    <small>${featureThemes[index].items.map(id => products[id].name).join(' · ')}</small></p>`).join('');
  const tables = state.fixtures.flatMap((fixture, index) => fixture.kind === 'table' && fixture.spot !== null
    ? [`<li class="display-table-option"><strong>${fixtureName(index)} · Aisle ${fixtureSection(index) + 1}</strong>
      <div class="fixture-preview fixture-table" aria-hidden="true">${fixtureItems(fixture.items)}</div>
      <small>${fixtureStockLabel(fixture.items)}</small>
      <div class="actions">${choices.map(theme => `<button class="secondary" data-action="set-feature" data-id="${index * featureThemes.length + theme}"
        aria-pressed="${active.some(feature => feature.fixture === index && feature.theme === theme)}" ${live || (active.length >= 2 && !active.some(feature => feature.fixture === index)) ? 'disabled' : ''}>${featureThemes[theme].name}</button>`).join('')}
      ${!live && active.some(feature => feature.fixture === index) ? `<button class="secondary" data-action="clear-feature" data-id="${index}">Clear</button>` : ''}</div>
      ${displayPresetView(index)}</li>`] : []).join('');
  const stocked = featureProducts(day);
  return `<h2 id="dialog-title">Featured display</h2>
    <p class="intro">Day ${day} · ${active.length}/${ledgerLevel() >= 1 ? 2 : 1} featured tables. Choose themes before opening.</p>
    ${tables ? '<p class="intro">Save a table’s stock and theme for later. Loading replaces its stock from available inventory. The theme returns when the calendar and featured display limit allow it.</p>' : ''}
    ${shopMessage ? `<p class="note">${shopMessage}</p>` : ''}
    ${active.length ? `<p class="note"><strong>${active.map(feature => featureThemes[feature.theme].name + ' · ' + fixtureName(feature.fixture)).join(' / ')}</strong>
      <small>${stocked.length ? 'Featured groceries · ' + stocked.map(id => products[id].name).join(' · ') : 'Stock matching groceries to attract shoppers.'}</small></p>` : ''}
    ${themeNotes}
    ${tables ? `<ul class="feature-tables">${tables}</ul>` : '<p class="intro">Buy a Display table in Upgrades after closing.</p>'}`;
}

function communityView() {
  const day = planningDay();
  const request = communityRequest(day);
  const order = communityOrder(day);
  const last = state.phase === 'close' ? communityOrder(state.day) : null;
  const conflict = preorderFor(day)?.shopper === request.shopper;
  const editable = canEditCommunity(day);
  const lines = request.items.map((id, index) => {
    const planned = order?.items[index] ?? id;
    const swap = request.swaps[id];
    const next = planned === id ? swap : id;
    const swapAvailable = next !== undefined && (next === id || productAvailable(next) || next === seasonalProduct(day));
    const stock = stockOnShelves(planned);
    return `<li class="catalog-row"><span class="catalog-icon" aria-hidden="true">${productShape(planned)}</span>
      <span><strong>${products[planned].name}</strong><small>${stock} displayed · ${state.delivery[planned]} in stockroom${planned !== id ? ' · In place of ' + products[id].name : ''}</small></span>
      ${next === undefined ? '' : `<button class="secondary" data-action="community-swap" data-id="${index}" ${editable && swapAvailable ? '' : 'disabled'}>Use ${products[next].name}</button>`}</li>`;
  }).join('');
  return `<h2 id="dialog-title">Community orders</h2>
    ${last ? `<p class="note">Day ${last.day} · ${communityRequest(last.day).name} · ${last.outcome}</p>` : ''}
    <p class="note"><strong>${request.name} · Day ${day}</strong><small>${neighbors[request.shopper].name} · ${request.items.length} groceries${order ? ' · ' + order.outcome : ''}</small></p>
    <p class="intro">${state.preparedPickup ? 'Have the whole order in the stockroom or on display when the shopper arrives.' : 'Have all items on display when the shopper arrives.'} You can choose a substitute before they start shopping.</p>
    <ul class="catalog">${lines}</ul>
    ${order ? '' : `<button class="primary" data-action="accept-community" ${state.phase === 'open' || conflict ? 'disabled' : ''}>Accept order</button>
      ${conflict ? '<p class="intro">This shopper already has a preorder for that day.</p>' : ''}`}`;
}

function loadDisplayPreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem(displayKey));
    return {text: saved?.text === true, controls: saved?.controls === true};
  } catch {
    return {text: false, controls: false};
  }
}

function applyDisplayPreferences() {
  layout.classList.toggle('large-text', displayPreferences.text);
  layout.classList.toggle('large-controls', displayPreferences.controls);
}

function displayView() {
  const switches = [['text', 'Larger text'], ['controls', 'Larger controls']];
  return `<h2 id="dialog-title">Display</h2><div class="display-options">${switches.map(([id, label]) =>
    `<button class="secondary" type="button" data-action="toggle-display" data-id="${id}" aria-pressed="${displayPreferences[id]}">
      <span>${label}</span><small aria-hidden="true">${displayPreferences[id] ? 'On' : 'Off'}</small></button>`
  ).join('')}</div>`;
}

function currentGrocerLook() {
  return grocerLooks.find(look => look.key === state.grocerLook) ?? grocerLooks[0];
}

function appearanceView() {
  const selected = currentGrocerLook().key;
  return `<h2 id="dialog-title">Choose your grocer</h2><div class="appearance-grid" role="group" aria-label="Grocer appearances">
    ${grocerLooks.map(({key, label}, index) => `<button class="secondary look-option" data-action="select-look" data-id="${index}" aria-pressed="${key === selected}">
      <span class="portrait" data-look="${key}" aria-hidden="true"></span><span>${label}</span>
    </button>`).join('')}
    </div>`;
}

function soundView() {
  const settings = shopAudio.settings();
  const supportsHaptics = shopAudio.supportsHaptics?.();
  const sliders = [['ambience', 'Shop ambience'], ['effects', 'Sound effects']].map(([key, label]) =>
    `<div class="sound-level">
      <label for="volume-${key}">${label}</label>
      <output id="level-${key}" for="volume-${key}">${settings[key]}%</output>
      <input type="range" id="volume-${key}" data-volume="${key}" min="0" max="100" value="${settings[key]}">
    </div>`
  ).join('');
  return `<h2 id="dialog-title">Sound</h2>
    ${sliders}
    <div class="actions"><button class="secondary" data-action="mute-sound">${settings.muted ? 'Unmute all' : 'Mute all'}</button>
      <button class="secondary" data-action="toggle-haptics" aria-pressed="${Boolean(settings.haptics && supportsHaptics)}" ${supportsHaptics ? '' : 'disabled'}>${supportsHaptics ? 'Checkout vibration' : 'Vibration unavailable'}</button></div>`;
}

function fixtureView() {
  const fixture = state.fixtures[selectedFixture];
  const count = fixture.items.length;
  const capacity = capacityFor(fixture.kind);
  const needed = missingStock();
  const live = state.phase === 'open';
  const feature = featuresFor(planningDay()).find(entry => entry.fixture === selectedFixture);
  const targets = Object.entries(fixture.targets).map(([id, quantity]) => products[id].name + ' ×' + quantity).join(' · ');
  const items = products.map((product, id) => {
    if (!canDisplay(fixture.kind, id) || !productAvailable(id)) return '';
    const placed = fixture.items.filter(item => item === id).length;
    const inCrate = live ? availableRoomStock(id) : state.delivery[id];
    if (!placed && !inCrate && !needed.includes(id)) return '';
    const controls = live
      ? `<button class="secondary" data-action="carry" data-id="${id}" ${canQueueStock(selectedFixture, id) ? '' : 'disabled'}>Carry one</button>`
      : `<button class="secondary" data-action="stock" data-id="${id}" aria-label="Place one ${product.name.toLowerCase()}" ${isStockable(selectedFixture, id) ? '' : 'disabled'}>Place</button>
         <button class="secondary" data-action="return-stock" data-id="${id}" aria-label="Return one ${product.name.toLowerCase()} to crate" ${placed ? '' : 'disabled'}>Return</button>`;
    return `<li class="catalog-row fixture-row">
      <span class="catalog-icon" aria-hidden="true">${productShape(id)}</span>
      <span><strong>${product.name} <span class="shelf-price" aria-label="Price ${money(live ? retailPrice(id) : priceForOpening(id))}">${money(live ? retailPrice(id) : priceForOpening(id))}</span></strong><small>${placed} here · ${inCrate} in crate${needed.includes(id) ? ' · On a wish list' : ''}</small></span>
      <div class="fixture-actions">${controls}</div>
    </li>`;
  }).join('');
  return `<h2 id="dialog-title">${fixtureName(selectedFixture)}</h2>
    <p class="intro">Aisle ${fixtureSection(selectedFixture) + 1} · ${count} of ${capacity} spaces used.</p>
    <div class="fixture-preview fixture-${fixture.kind}" style="--fixture-columns:${fixtureColumns(capacity)}" aria-hidden="true">${fixtureItems(fixture.items, capacity)}</div>
    ${fixture.kind === 'table' ? `<p class="intro">${feature?.fixture === selectedFixture ? 'Featured theme · ' + featureThemes[feature.theme].name : 'Stock this table with any shelf groceries.'}</p>
      <button class="secondary" data-action="features">Featured display</button>` : ''}
    <p class="intro">${targets ? 'Refill targets · ' + targets : 'Place products here to set refill targets.'}</p>
    <button class="secondary" data-action="refill-first" aria-pressed="${Boolean(fixture.refillFirst)}">Refill first · ${fixture.refillFirst ? 'On' : 'Off'}</button>
    ${live ? '<p class="intro">Choose an item to carry here from the stockroom.</p>' : !state.unpacked ? '<p class="intro">Open the stockroom crate to start placing items.</p>' : ''}
    ${items ? `<ul class="catalog">${items}</ul>` : '<p class="intro">Visit Farmer Ada to order groceries for this fixture.</p>'}`;
}

function forecastDemand(day, visitors = visitorPlan(day)) {
  const wanted = products.map(() => 0);
  const special = morningSpecial(day);
  for (const [position, shopper] of visitors.entries()) {
    const items = new Set([...shopWishes(shopper, day, position, visitors.length), ...pickupItems(day, shopper)]);
    if (special !== null && position < 3 && (neighbors[shopper].interests.includes('Bakery') || personalityFor(shopper).seasonal)) {
      items.add(special);
    }
    for (const item of items) wanted[item]++;
  }
  return wanted;
}

function outstandingDemand() {
  const wanted = products.map(() => 0);
  for (const [position, shopper] of state.visitors.entries()) {
    if (position < state.served) continue;
    const items = state.orders[shopper] ?? new Set([
      ...shopWishes(shopper, state.day, position, state.visitors.length), ...pickupItems(state.day, shopper),
    ]);
    for (const item of items) {
      if (!state.picked[position].includes(item)) wanted[item]++;
    }
  }
  return wanted;
}

function restockPlan() {
  const day = state.phase === 'close' ? state.day + 1 : state.day;
  const wanted = state.phase === 'open' ? outstandingDemand() : forecastDemand(day);
  return products.flatMap((product, id) => {
    if (!productAvailable(id)) return [];
    const displayed = stockOnShelves(id);
    const room = availableRoomStock(id);
    const basket = availableBasketStock(id);
    const onTheWay = state.delivery[id] - room + state.stockJobs.filter(job => job.fromBasket && job.product === id).length;
    const need = Math.max(0, wanted[id] - displayed - onTheWay - basket);
    if (!need) return [];
    const move = Math.min(need, room);
    return [{ id, product, expected: wanted[id], displayed, room, basket, onTheWay, move, order: need - move }];
  });
}

function restockDestination(id) {
  const options = [...state.fixtures.entries()].filter(([index]) =>
    state.phase === 'prep' ? isStockable(index, id) : canQueueStock(index, id));
  const featured = new Set(featuresFor(state.day).filter(feature => featureThemes[feature.theme].items.includes(id)).map(feature => feature.fixture));
  options.sort(([aIndex, a], [bIndex, b]) => {
    const score = (fixture, index) => Number(featured.has(index)) * 4 + Number(!!fixture.targets[id]) * 2 + Number(!!fixture.refillFirst);
    return score(b, bIndex) - score(a, aIndex) || a.spot - b.spot;
  });
  return options[0]?.[0];
}

function draftRestockBasket() {
  if (state.phase === 'open') return '';
  const lines = supplierCartLines();
  let added = 0;
  let remaining = 0;
  for (const {id, order} of restockPlan()) {
    if (!order) continue;
    const offers = state.supplierAccess.flatMap(supplier => {
      const quote = supplierCartQuote(supplier, id);
      return quote?.available ? [{supplier, quote, line: lines.find(entry => entry.supplier === supplier && entry.id === id)}] : [];
    }).sort((a, b) => a.quote.price / a.quote.pack - b.quote.price / b.quote.pack);
    let need = order - offers.reduce((units, {quote, line}) =>
      units + Math.min(quote.available, line?.quantity ?? 0) * quote.pack, 0);
    for (const {supplier, quote, line} of offers) {
      if (need <= 0) break;
      const quantity = Math.min(Math.ceil(need / quote.pack), quote.available - (line?.quantity ?? 0));
      if (quantity <= 0) continue;
      if (line) line.quantity += quantity;
      else lines.push({supplier, id, quantity});
      added += quantity * quote.pack;
      need -= quantity * quote.pack;
    }
    remaining += Math.max(0, need);
  }
  state.supplierCart = lines.map(({supplier, id, quantity}) => ({supplier, id, quantity}));
  const summary = added ? 'Added ' + added + (added === 1 ? ' grocery' : ' groceries') + ' to your draft.'
    : 'No groceries were added.';
  return summary + (remaining ? ' ' + remaining + ' forecasted ' + (remaining === 1 ? 'unit is' : 'units are') + ' unavailable.' : '');
}

function stockroomFillPlan() {
  const stock = products.map((_, id) => Math.max(0, availableRoomStock(id)));
  const moves = [];
  const missing = {};
  for (const [index, fixture] of staffStockOrder()) {
    const displayed = countItems(fixture.items);
    let space = Math.max(0, capacityFor(fixture.kind) - fixture.items.length);
    for (const [key, target] of Object.entries(fixture.targets)) {
      const id = Number(key);
      if (!productAvailable(id) || !canDisplay(fixture.kind, id)) continue;
      const need = Math.max(0, target - (displayed[id] ?? 0));
      const units = Math.min(need, stock[id], space);
      if (units) moves.push({index, id, units});
      stock[id] -= units;
      space -= units;
      if (need > units) missing[id] = (missing[id] ?? 0) + need - units;
    }
  }
  return {moves, missing};
}

function canFillFromStockroom() {
  return state.phase !== 'open' && (state.phase === 'close' || state.unpacked) && !state.stockJobs.length;
}

function stockroomFillView() {
  if (!canFillFromStockroom()) return '';
  const {moves, missing} = stockroomFillPlan();
  const packed = {};
  for (const {id, units} of moves) packed[id] = (packed[id] ?? 0) + units;
  const list = counts => Object.entries(counts).map(([id, units]) => products[id].name + ' × ' + units).join(' · ');
  if (!moves.length && !Object.keys(missing).length) return '';
  return `<section class="note restock-preview"><h3>Fill from stockroom</h3>
    <small>Refill your saved shelf targets, starting with fixtures marked refill first.</small>
    ${moves.length ? `<p><strong>Ready to move</strong><small>${list(packed)}</small></p>` : ''}
    ${Object.keys(missing).length ? `<p><strong>Left short of target</strong><small>${list(missing)}</small></p>` : ''}
    <button class="secondary" data-action="restock-fill" ${moves.length ? '' : 'disabled'}>Fill from stockroom</button>
  </section>`;
}

function restockView() {
  const today = state.phase !== 'close';
  const seasonalOffer = seasonalCrateOffer();
  const rows = restockPlan().map(({id, product, expected, displayed, room, basket, onTheWay, move, order}) => {
    const quote = order ? supplierOptions(id)[0] : null;
    const seasonal = seasonalOffer?.id === id && seasonalOffer.crates > 0;
    const orderHint = order ? 'Order ' + order + (quote ? ' from ' + suppliers[quote.index].name + ' at ' + money(quote.cost) + ' each'
      : seasonal ? ' · crates available from Ada' : ' · unavailable today') : '';
    const suggestions = [move ? 'Move ' + move + ' from stockroom' : '', orderHint].filter(Boolean).join(' · ');
    return `<li class="catalog-row restock-row">
      <span class="catalog-icon" aria-hidden="true">${productShape(id)}</span>
      <span><strong>${product.name}</strong><small>${expected} expected · ${displayed} displayed · ${room} in stockroom${basket ? ' · ' + basket + ' in your basket' : ''}${onTheWay ? ' · ' + onTheWay + ' on the way' : ''}</small>
        <small>${suggestions}</small></span>
      <div class="restock-actions">
        ${move ? `<button class="secondary" data-action="restock-place" data-id="${id}" ${restockDestination(id) === undefined ? 'disabled' : ''}>${state.phase === 'open' ? 'Carry one' : 'Stock one'}</button>` : ''}
        ${order && quote ? `<button class="secondary" data-action="restock-buy" data-id="${id}" ${canBuyStock(id, quote.index) ? '' : 'disabled'}>Order one</button>` : ''}
      </div></li>`;
  }).join('');
  return `<h2 id="dialog-title">Restock list</h2>
    <p class="intro">Plan refills using ${today ? 'today’s' : 'tomorrow’s'} demand. Move stock you already have and order individual shortages at today’s prices.</p>
    <div class="actions"><button class="secondary" data-action="farmer">Browse supplier catalogs</button>
      ${state.phase === 'open' ? '' : '<button class="primary" data-action="draft-restock">Draft supplier basket</button>'}</div>
    ${state.phase === 'prep' && !state.unpacked ? '<button class="secondary" data-action="unpack">Unpack stockroom</button>' : ''}
    ${shopMessage ? `<p class="note">${shopMessage}</p>` : ''}
    ${stockroomFillView()}
    ${rows ? `<ul class="catalog">${rows}</ul>` : '<p class="note">Your inventory covers the forecast.</p>'}`;
}

function stockroomView() {
  const live = state.phase === 'open';
  const packed = countItems(state.playerStock);
  const items = products.map((product, id) => {
    if (!catalogAvailable(id)) return '';
    const count = availableRoomStock(id);
    if (!count && !packed[id]) return '';
    return `<li class="catalog-row"><span class="catalog-icon" aria-hidden="true">${productShape(id)}</span>
      <span><strong>${product.name}</strong><small>${count} available${packed[id] ? ' · ' + packed[id] + ' in your basket' : ''}</small></span>
      ${live ? `<div class="fixture-actions">
        <button class="secondary" data-action="basket-take" data-id="${id}" aria-label="Take one ${product.name}" ${count > 0 && state.playerStock.length < playerBasketCapacity && productAvailable(id) ? '' : 'disabled'}>Take</button>
        ${packed[id] ? `<button class="secondary" data-action="basket-return" data-id="${id}" aria-label="Return one ${product.name}" ${availableBasketStock(id) > 0 ? '' : 'disabled'}>Return</button>` : ''}
      </div>` : ''}</li>`;
  }).join('');
  return `<h2 id="dialog-title">Stockroom</h2>
    ${live ? `<p class="note"><strong>Stock basket · ${state.playerStock.length}/${playerBasketCapacity}</strong><small>Pack groceries, return to the floor, then tap a highlighted shelf to stock it.</small></p>
      <form method="dialog"><button class="primary">Back to shop floor</button></form>` : '<p class="intro">Stock carried over to the next shift.</p>'}
    ${state.stockJobs.length ? `<p class="note">${state.stockJobs.length} restock trips queued or underway.</p>` : ''}
    ${items ? `<ul class="catalog">${items}</ul>` : '<p class="intro">The stockroom is empty.</p>'}`;
}

function describePreorder(order) {
  if (order.story === 'lantern-soup') return 'Mina’s Lantern Soup · Tomatoes, basil, and sourdough for the landing supper. Evening pickup.';
  return `${neighbors[order.shopper].name} wants ${order.items.map(id => products[id].name.toLowerCase()).join(' and ')}.`;
}

function forecastView() {
  const day = state.day + 1;
  const weather = weatherTypes[weatherForDay(day)];
  const event = eventFor(day);
  const expected = visitorPlan(day);
  const reputation = expected.flatMap(index => neighbors[index].department
    ? [neighbors[index].name + ' for ' + neighbors[index].department.toLowerCase()] : []);
  const confirmed = preorderFor(day);
  const order = confirmed ?? preorderProposal(day);
  const current = preorderFor(state.day);
  const features = featuresFor(day);
  const community = communityOrder(day);
  const communityConflict = community?.shopper === order.shopper;
  const wanted = forecastDemand(day, expected);
  const shortages = products.map((product, id) => ({ id, product, shortage: wanted[id] - stockOnShelves(id) - state.delivery[id] }))
    .filter(row => row.shortage > 0 && productAvailable(row.id))
    .sort((a, b) => b.shortage - a.shortage).slice(0, 10);
  const rows = shortages.map(({id, product, shortage}) => {
    const quote = supplierOptions(id, day)[0];
    const price = quote ? ` · est. ${money(quote.cost)} from ${suppliers[quote.index].name}` : '';
    return `<li><strong>${product.name}</strong> · short ${shortage}${price}</li>`;
  }).join('');
  return `<h2 id="dialog-title">Tomorrow’s forecast</h2>
    <p class="intro">Day ${day} · ${expected.length} expected visitors. Shortages compare wish lists with display and stockroom inventory.</p>
    ${reputation.length ? `<p class="note"><strong>Word of mouth</strong><small>${reputation.join(' · ')}</small></p>` : ''}
    <p class="note"><strong>${weather.label}</strong><small>${weather.forecast}</small></p>
    ${event ? `<p class="note"><strong>Neighborhood event · ${event.name}</strong><small>${event.note}</small></p>` : ''}
    <p class="note"><strong>Ada’s seasonal crate</strong><small>${products[seasonalProduct(day)].name}</small></p>
    ${features.length ? `<p class="note"><strong>Featured displays · ${features.map(feature => featureThemes[feature.theme].name).join(' · ')}</strong></p>` : ''}
    ${community ? `<p class="note"><strong>Community order · ${communityRequest(day).name}</strong><small>${community.items.map(id => products[id].name).join(' · ')}</small></p>` : ''}
    ${rows ? `<h3>What to reorder</h3><ul class="forecast-list">${rows}</ul>` : '<p class="note">Current inventory covers the forecast.</p>'}
    ${current ? `<p class="note"><strong>Today’s preorder · ${current.outcome}</strong>${describePreorder(current)}</p>` : ''}
    <h3>Tomorrow’s preorder</h3>
    <p class="note">${describePreorder(order)}${confirmed ? ' Accepted.' : ''}</p>
    <p class="intro">${state.preparedPickup ? 'Keep the whole order in the stockroom or on display. Fully stocked orders can go straight to the pickup shelf.' : 'Have all requested items on display when they arrive. Items on display are held while the preorder is pending.'} The shopper still checks prices against their budget.</p>
    <div class="actions"><button class="secondary" data-action="calendar">Neighborhood calendar</button></div>
    ${confirmed ? '' : `<button class="primary" data-action="preorder" ${state.phase === 'open' || communityConflict ? 'disabled' : ''}>Accept preorder</button>`}`;
}

function staffCount(role) {
  return state.staff.filter(person => person.role === role).length;
}

function canHire(role, level) {
  const details = staffRoles[role];
  return details && Number.isInteger(level) && level >= 1 && level <= 3 && state.phase !== 'open' &&
    staffCount(role) < details.limit && state.wallet - details.fees[level - 1] >= restockReserve();
}

function staffTask(index) {
  const person = state.staff[index];
  const worker = workers.get(String(index));
  if (worker?.task) return worker.task;
  if (state.phase !== 'open') return 'Off shift.';
  if (person.role === 'stocker') return 'Ready to restock.';
  if (!worker?.ready) return 'Walking to the register.';
  return state.autoCashier ? 'Waiting at the register.' : 'Automatic checkout is off.';
}

function setStaffTask(worker, task) {
  worker.task = task;
  if (worker.key === 'player' || dialogView !== 'staff') return;
  const status = dialogContent.querySelector(`[data-staff-status="${worker.key}"]`);
  if (status) status.textContent = staffTask(Number(worker.key));
}

function staffPriorityOptions() {
  return [
    ['anywhere', 'Whole store'],
    ...Array.from({length: sectionCount()}, (_, index) => ['aisle:' + index, 'Aisle ' + (index + 1)]),
    ...state.categories.map(category => ['department:' + category, category]),
  ];
}

function staffSpriteView(role, appearance) {
  return `<span class="overhead-shopper on-floor staff-sprite ${role}-worker" data-look="${appearance.look}" style="--sprite-x:${spritePosition(appearance.sprite)}" aria-hidden="true">${characterBody()}</span>`;
}

function staffMemberView(person, index, name, appearance) {
  const choices = staffPriorityOptions();
  const priority = choices.some(([value]) => value === person.priority) ? person.priority : 'anywhere';
  return `<li class="staff-member">
    <strong>${staffSpriteView(person.role, appearance)}${name} · Level ${person.level}</strong><small data-staff-status="${index}">${staffTask(index)}</small>
    ${person.role === 'stocker' ? `<label for="staff-priority-${index}">Priority</label><select id="staff-priority-${index}" data-staff-priority="${index}" aria-label="${name} priority">
      ${choices.map(([value, label]) => `<option value="${value}"${value === priority ? ' selected' : ''}>${label}</option>`).join('')}
    </select>` : ''}
  </li>`;
}

function staffView() {
  const groups = Object.entries(staffRoles).map(([role, details], index) => {
    const team = state.staff.map((person, index) => ({person, index})).filter(({person}) => person.role === role);
    const hires = details.fees.map((fee, rank) =>
      `<button class="secondary" data-action="hire" data-id="${index * 3 + rank}" ${canHire(role, rank + 1) ? '' : 'disabled'}>Level ${rank + 1} · ${speedLabels[rank]} · ${money(fee)}</button>`
    ).join('');
    return `<section class="staff-group"><h3>${team.length < details.limit ? staffSpriteView(role, details.looks[team.length]) : ''}${details.name}s · ${team.length}/${details.limit}</h3>
      <p class="intro">${role === 'cashier' ? 'Take turns at the register when automatic checkout is on.' : 'Stockers fill your refill targets. They help elsewhere when their priority has no work.'}</p>
      ${team.length ? `<ul class="staff-roster">${team.map(({person, index}, number) => staffMemberView(person, index, details.name + ' ' + (number + 1), details.looks[number])).join('')}</ul>` : ''}
      <div class="actions">${hires}</div></section>`;
  }).join('');
  return `<h2 id="dialog-title">Staff</h2><p class="intro">Hire before opening or after closing. Each employee has a one-time hiring cost.</p>
    <p class="receipt-line"><span>Shop balance</span><strong>${money(state.wallet)}</strong></p>
    ${shopMessage ? `<p class="catalog-message">${shopMessage}</p>` : ''}
    ${groups}
    <button class="secondary" data-action="toggle-cashier" ${staffCount('cashier') ? '' : 'disabled'}>Automatic checkout: ${state.autoCashier ? 'On' : 'Off'}</button>`;
}

function portraitView(profile) {
  if (profile.sprite !== undefined && !['mina', 'ren', 'jo'].includes(profile.portrait)) {
    return `<span class="portrait portrait-story" style="--sprite-x:${spritePosition(profile.sprite)};--portrait-accent:${profile.accent}" aria-hidden="true"></span>`;
  }
  return `<span class="portrait portrait-${profile.portrait}" aria-hidden="true"></span>`;
}

function checkoutView() {
  const neighbor = lineup()[state.served];
  const profile = regularProfiles[neighbor.name];
  const remark = state.shopperMemories[neighbor.index]?.heard === state.day ? rememberedRemark(neighbor.index) : '';
  const story = nextChapter(neighbor.name);
  const total = basketTotal(neighbor);
  const allScanned = state.scanned.length === neighbor.basket.length;
  const allBagged = state.bagged.length === neighbor.basket.length;
  const list = allScanned && !allBagged ? neighbor.basket.map(id => {
    const product = products[id];
    const finished = state.bagged.includes(id);
    return `<li><button class="option" data-action="bag" data-id="${id}" ${finished ? 'disabled' : ''}>
      <span class="basket-figure" aria-hidden="true">${productShape(id)}</span><span>${product.name}</span>
      <span class="item-action">${finished ? 'Bagged ✓' : product.weight === 0 ? 'Bag · delicate' : 'Bag'}</span></button></li>`;
  }).join('') : '';
  const nextAction = allBagged ? packedBasket(neighbor) + paymentView(neighbor, total) : allScanned
    ? `<section class="bag-station" aria-label="Bagging station"><div class="bag-header">${paperBag(state.bagged)}
      <div><strong>Bagging · ${state.bagged.length}/${neighbor.basket.length}</strong><p class="intro">Bag sturdy items first and delicate groceries last.</p></div>
      </div><ul class="checkout-list">${list}</ul></section>`
    : scanBeltView(neighbor);
  const greeting = `<p class="intro">${neighbor.greeting}</p>`;
  const introduction = profile
    ? `<div class="customer-message regular-profile">${portraitView(profile)}<div><strong>${profile.role}</strong>${greeting}</div></div>`
    : `<p class="customer-message intro">${neighbor.greeting}</p>`;
  return `<h2 id="dialog-title">${neighbor.name} at the till</h2><p class="intro">Customer ${state.served + 1} of ${lineup().length} · ${personalityFor(neighbor.index).name}</p>
    ${state.guidedStart && !state.guideHidden && state.day === 1 && state.served === 0 ? `<p class="tutorial-checkout">${allBagged
      ? 'Finish by entering the total for card or choosing the correct change for cash.' : allScanned
        ? 'Bag sturdy groceries first and delicate groceries last.' : 'Tap the item on the scanner belt or slide it over the scanner.'}</p>` : ''}
    ${introduction}
    ${remark ? `<p class="note">“${remark}”</p>` : ''}
    ${story ? `<p class="note"><strong>${story.title}</strong><small>“${story.text}”</small></p>` : ''}
    ${receiptPreview(neighbor, state.scanned)}${nextAction}
    ${paymentFeedback ? `<p class="feedback">${paymentFeedback}</p>` : ''}`;
}

function paperBag(items) {
  return `<span class="paper-bag" aria-hidden="true"><span class="bag-groceries">${items.map(id =>
    `<span>${productShape(id)}</span>`
  ).join('')}</span></span>`;
}

function packedBasket(neighbor) {
  return `<div class="packed-basket">${paperBag(neighbor.basket)}<strong>${neighbor.basket.length} packed</strong></div>`;
}

function scanBeltView(neighbor) {
  const pending = neighbor.basket.filter(id => !state.scanned.includes(id));
  const [id, ...next] = pending;
  return `<section class="scan-station" aria-label="Scanning station">
    <div class="scan-header"><strong>Scanning · ${state.scanned.length}/${neighbor.basket.length}</strong>
      <p class="intro" id="scan-guide">Slide right across the scanner, or tap the grocery.</p></div>
    <div class="scan-belt">
      <span class="scan-reader" aria-hidden="true"><i></i><b>Scanner</b></span>
      <span class="scan-arrow" aria-hidden="true">→</span>
      <button class="scan-item" type="button" data-action="scan" data-id="${id}" aria-describedby="scan-guide" aria-label="Scan ${products[id].name}">
        <span class="scan-product" aria-hidden="true">${productShape(id)}</span>
      </button>
    </div>
    <p class="scan-caption"><strong>${products[id].name}${orderedDayOld(neighbor.index, id) ? ' (day-old)' : ''}</strong><span>${money(salePrice(neighbor, id))}</span></p>
    ${next.length ? `<ul class="scan-queue" aria-label="Groceries waiting to be scanned">${next.map(product =>
      `<li><span aria-hidden="true">${productShape(product)}</span>${products[product].name}</li>`).join('')}</ul>` : ''}
  </section>`;
}

function scannerGeometry(button) {
  const belt = button.closest('.scan-belt');
  const item = button.getBoundingClientRect();
  const reader = belt.querySelector('.scan-reader').getBoundingClientRect();
  const end = belt.getBoundingClientRect().right - item.right - 12;
  return {button, belt, end, threshold: reader.left + reader.width / 2 - item.left - item.width / 2};
}

async function finishScan(scan) {
  if (scanAnimation || !manualCheckoutOpen() || dialogView === 'terminal') return;
  const customer = state.served;
  const hadFocus = document.activeElement === scan.button;
  scanAnimation = scan;
  scan.belt.classList.add('scan-confirmed');
  scan.button.classList.add('scan-glide');
  scan.button.style.setProperty('--scan-shift', Math.max(0, scan.end) + 'px');
  await wait(motionPreference.matches ? 0 : 240);
  if (scanAnimation !== scan) return;
  scanAnimation = null;
  if (!manualCheckoutOpen() || dialogView === 'terminal' || state.served !== customer) return;
  if (!updateGame('scan', Number(scan.button.dataset.id))) renderDialog();
  if (hadFocus) dialogContent.querySelector('button:not(:disabled)')?.focus({preventScroll: true});
}

function basketTotal(neighbor) {
  return neighbor.basket.reduce((sum, id) => sum + salePrice(neighbor, id), 0);
}

function eveningPrice(index, id) {
  const offer = state.eveningPrices[index];
  return offer?.id === id ? offer.price : retailPrice(id);
}

function salePrice(neighbor, id) {
  return state.bundleOrders[neighbor.index]?.prices[id] ?? Math.min(
    state.bakeryPromos[neighbor.index]?.prices[id] ?? retailPrice(id),
    state.dayOldOrders[neighbor.index]?.prices[id] ?? retailPrice(id), eveningPrice(neighbor.index, id));
}

function orderedDayOld(index, id) {
  return categoryFor(id) === 'Bakery' ? state.dayOldOrders[index]?.items.includes(id) : undefined;
}

function hasBakeryDiscount(neighbor, id) {
  const promo = state.bakeryPromos[neighbor.index]?.prices[id];
  return promo !== undefined && state.bundleOrders[neighbor.index]?.prices[id] === undefined && salePrice(neighbor, id) === promo;
}

function receiptPreview(neighbor, items) {
  const complete = items.length === neighbor.basket.length;
  const total = basketTotal({...neighbor, basket: items});
  const bundle = state.bundleOrders[neighbor.index];
  const promo = state.bakeryPromos[neighbor.index];
  return `<details class="receipt-preview" id="checkout-receipt"${receiptExpanded ? ' open' : ''}>
    <summary>Receipt preview <strong>${money(total)}</strong></summary>
    ${bundle ? `<p class="intro">${escapeText(bundle.name)} · ${money(bundle.total)} bundle · Saves ${money(bundle.savings)}</p>` : ''}
    ${promo && items.some(id => hasBakeryDiscount(neighbor, id)) ? `<p class="intro">${promo.kind === 'morning' ? 'Morning special' : 'Bakery closing markdown'}</p>` : ''}
    ${!bundle && items.some(id => eveningPrice(neighbor.index, id) < retailPrice(id) && salePrice(neighbor, id) === eveningPrice(neighbor.index, id))
      ? '<p class="intro">Evening special</p>' : ''}
    ${items.length ? `<ul>${items.map(id => `<li><span>${products[id].name}${orderedDayOld(neighbor.index, id) ? ' (day-old)' : ''}</span><span>${money(salePrice(neighbor, id))}</span></li>`).join('')}</ul>`
      : '<p class="intro">Scanned items will appear here.</p>'}
    <p class="receipt-line"><span>${complete ? 'Basket total' : 'Scanned total'}</span><strong>${money(total)}</strong></p>
  </details>`;
}

function cashReceived(total) {
  return Math.ceil(total / 500) * 500;
}

function paymentView(neighbor, total) {
  if (neighbor.payment === 'card') {
    return '<div class="actions"><button class="primary" data-action="terminal">Open card terminal</button></div>';
  }
  const received = cashReceived(total);
  const due = received - total;
  const remaining = due - state.change;
  return `<section class="cash-totals" aria-label="Cash payment totals">
    <p class="receipt-line"><span>Cash received</span><strong>${money(received)}</strong></p>
    <p class="receipt-line"><span>Change due</span><strong>${money(due)}</strong></p>
    <p class="receipt-line"><span>Change selected</span><strong>${money(state.change)}</strong></p>
    <p class="receipt-line change-remainder${remaining === 0 ? ' change-exact' : remaining < 0 ? ' change-over' : ''}">
      <span>${remaining < 0 ? 'Over by' : remaining === 0 ? 'Exact change selected' : 'Still to give'}</span><strong>${money(Math.abs(remaining))}</strong></p>
    </section>
    <div class="cash-drawer" aria-label="Cash drawer">${denominations.map(amount => `<button class="option ${amount >= 100 ? 'note-slot' : 'coin-slot'}" data-action="change" data-id="${amount}">${money(amount)}</button>`).join('')}</div>
    <div class="actions"><button class="primary" data-action="cash">Give change</button>
      <button class="secondary" data-action="clear" ${state.change ? '' : 'disabled'}>Clear</button></div>`;
}

function terminalView() {
  const neighbor = lineup()[state.served];
  const keypad = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'back'].map(key =>
    `<button type="button" class="terminal-key" data-action="terminal-key" data-id="${key}"${key === 'back' ? ' aria-label="Delete last digit"' : key === '.' ? ' aria-label="Decimal point"' : ''}>${key === 'back' ? '⌫' : key}</button>`
  ).join('');
  return `<h2 id="dialog-title">Card terminal</h2>
    <p class="intro">Enter the amount from ${neighbor.name}’s receipt.</p>
    ${receiptPreview(neighbor, neighbor.basket)}
    ${packedBasket(neighbor)}
    <form id="card-entry">
      <div class="terminal-device">
        <div class="terminal-screen">
          <label for="card-total">Amount to charge</label>
          <div class="terminal-amount"><span aria-hidden="true">$</span><input id="card-total" name="total" type="text" inputmode="none" maxlength="10" autocomplete="off" placeholder="0.00" ${paymentFeedback ? 'aria-invalid="true" aria-describedby="terminal-error"' : ''}></div>
        </div>
        <div class="terminal-keys" aria-label="Card terminal keypad">${keypad}
          <button class="terminal-key terminal-clear" type="button" data-action="terminal-key" data-id="clear">Clear</button>
          <button class="terminal-key terminal-enter" type="submit">Enter <span aria-hidden="true">↵</span></button>
        </div>
        <span class="terminal-slot" aria-hidden="true"></span>
      </div>
      ${paymentFeedback ? `<p class="feedback" id="terminal-error">${paymentFeedback}</p>` : ''}
      <div class="actions"><button class="secondary" type="button" data-action="checkout">Back to checkout</button></div>
    </form>`;
}

function pressTerminalKey(key) {
  const field = dialogContent.querySelector('#card-total');
  const amount = field.value;
  if (key === 'clear') field.value = '';
  else if (key === 'back') field.value = amount.slice(0, -1);
  else {
    const next = amount === '' && key === '.' ? '0.' : amount + key;
    if (!/^\d{1,7}(?:[.,]\d{0,2})?$/.test(next)) return;
    field.value = next;
  }
  cardEntry = field.value;
  if (paymentFeedback) {
    paymentFeedback = '';
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
    dialogContent.querySelector('#terminal-error')?.remove();
  }
}

function parseCardTotal(input) {
  const amount = /^(\d{1,7})(?:[.,](\d{1,2}))?$/.exec(input.trim());
  return amount ? Number(amount[1]) * 100 + Number((amount[2] || '').padEnd(2, '0')) : NaN;
}

function supplierCatalogRows() {
  const gaps = Object.fromEntries(restockPlan().map(row => [row.id, row.order]));
  const seasonal = selectedSupplier === seasonalSupplier ? seasonalCrateOffer() : null;
  const rows = products.flatMap((product, id) => {
    if (!productAvailable(id) || (product.seasonal && seasonal?.id !== id)) return [];
    const offer = supplierOffer(id, selectedSupplier);
    const category = categoryFor(id);
    if (!offer || (supplierCategory && supplierCategory !== category)) return [];
    return [{product, id, category, offer, seasonal: Boolean(product.seasonal), missing: gaps[id] ?? 0}];
  });
  const compare = {
    price: (a, b) => a.offer.cost - b.offer.cost,
    demand: (a, b) => b.missing - a.missing,
    stock: (a, b) => b.offer.units - a.offer.units,
  }[supplierSort];
  return rows.sort((a, b) => (compare?.(a, b) ?? 0) || a.product.name.localeCompare(b.product.name));
}

function farmerView() {
  const supplier = suppliers[selectedSupplier];
  const choices = suppliers.map((person, index) =>
    state.supplierAccess.includes(index)
      ? `<button class="secondary" type="button" data-action="supplier" data-id="${index}" aria-pressed="${index === selectedSupplier}">${person.name}</button>`
      : ''
  ).join('');
  const items = supplierCatalogRows().map(({product, id, category, offer, seasonal, missing}) => {
    const alternative = seasonal ? [] : supplierOptions(id).filter(other => other.index !== selectedSupplier);
    const available = seasonal ? Math.floor(offer.units / seasonalCrateSize) + ' crates available · ' + seasonalCrateSize + ' per crate' : offer.units + ' available';
    return `<li class="catalog-row supplier-product">
      <span class="catalog-icon" aria-hidden="true">${productShape(id)}</span>
      <span><strong>${product.name}</strong><small>${category} · ${available} · ${money(offer.cost)} each</small>
        <small>${stockOnShelves(id)} displayed · ${state.delivery[id]} in stockroom${missing ? ' · ' + missing + ' short' : ''}</small>
        ${seasonal ? `<small>Next seasonal crate · ${products[seasonalProduct(state.day + 1)].name}</small>` : ''}</span>
      ${cartAddButton(selectedSupplier, id, supplierCartQuote(selectedSupplier, id))}
      ${alternative.length ? `<details class="order-quotes" data-quote-product="${id}"${openSupplierQuotes.has(id) ? ' open' : ''}>
        <summary>Compare suppliers</summary>
        ${alternative.map(quote => `<div class="supplier-quote"><small>${suppliers[quote.index].label} · ${quote.units} available</small>
          ${cartAddButton(quote.index, id, supplierCartQuote(quote.index, id))}</div>`).join('')}</details>` : ''}
    </li>`;
  }).join('');
  return `<h2 id="dialog-title">Supplier market</h2>
    <div class="supplier-tabs" aria-label="Select a supplier">${choices}</div>
    <div class="supplier-profile">${portraitView(supplier)}<div><strong>${supplier.label}</strong>
      <p class="intro">${supplier.effect}</p><p class="intro">${supplier.greeting}</p></div></div>
    <p class="intro">Compare prices and place orders for the stockroom. ${state.phase === 'open' ? 'Ordering opens before and after the shift.' : 'Use the Restock list to see which shelves need groceries.'}</p>
    <div class="supplier-order-bar"><span>Balance <strong>${money(state.wallet)}</strong></span>
      <button class="secondary" data-action="restock">Restock list</button>
      <button class="primary" data-action="supplier-cart">Order basket (${state.supplierCart.reduce((count, line) => count + line.quantity, 0)})</button></div>
    <div class="supplier-filters">
      <label>Product type <select id="supplier-category"><option value="">All types</option>${state.categories.map(category =>
        `<option${supplierCategory === category ? ' selected' : ''}>${category}</option>`).join('')}</select></label>
      <label>Sort by <select id="supplier-sort">${Object.entries(supplierSorts).map(([key, label]) =>
        `<option value="${key}"${supplierSort === key ? ' selected' : ''}>${label}</option>`).join('')}</select></label>
    </div>
    ${shopMessage ? `<p class="catalog-message">${shopMessage}</p>` : ''}
    ${items ? `<ul class="catalog">${items}</ul>` : supplierCategory
      ? '<p class="intro">No items of this type at this supplier. Try another type or supplier.</p>'
      : '<p class="intro">Unlock a grocery category this supplier carries and place a compatible fixture to order here.</p>'}`;
}

function cartAddButton(supplier, id, quote) {
  const inBasket = state.supplierCart.find(line => line.supplier === supplier && line.id === id)?.quantity ?? 0;
  return `<button class="secondary" data-action="cart-add" data-id="${supplierCartId(supplier, id)}"
    aria-label="Add ${quote?.pack > 1 ? 'a crate of ' : ''}${products[id].name} from ${suppliers[supplier].name}"
    ${!quote || inBasket >= quote.available ? 'disabled' : ''}>${!quote?.available ? 'Sold out'
      : inBasket >= quote.available ? 'In basket' : 'Add · ' + money(quote.price)}</button>`;
}

function supplierCartView() {
  const lines = supplierCartLines();
  const {total, issue} = supplierCartReview(lines);
  const previous = previousSupplierOrder();
  const rows = lines.map(({key, supplier, id, quantity, quote}) => `<li class="catalog-row order-row">
    <span class="catalog-icon" aria-hidden="true">${productShape(id)}</span>
    <span><strong>${products[id].name}</strong><small>${suppliers[supplier].label}
      ${quote ? ' · ' + money(quote.price) + (quote.pack > 1 ? ' per crate of ' + quote.pack : ' each') : ' · Unavailable today'}
      ${quote && quantity > quote.available ? ' · Only ' + quote.available + ' available' : ''}</small></span>
    <strong>${quote ? money(quote.price * quantity) : '—'}</strong>
    <div class="order-quantity">
      <button class="secondary" data-action="cart-remove" data-id="${key}" aria-label="Remove one ${products[id].name} line unit from ${suppliers[supplier].name}">−</button>
      <span>${quantity}${quote?.pack > 1 ? ' crates' : ''}</span>
      <button class="secondary" data-action="cart-add" data-id="${key}" aria-label="Add one ${products[id].name} line unit from ${suppliers[supplier].name}"
        ${!quote || quantity >= quote.available ? 'disabled' : ''}>+</button>
    </div></li>`).join('');
  return `<h2 id="dialog-title">Supplier order basket</h2>
    ${previous ? `<div class="actions"><button class="secondary" data-action="cart-repeat" ${state.phase === 'open' ? 'disabled' : ''}>
      Copy Week ${gameWeek(previous.day) + 1} order</button></div><p class="intro">Reuse the most recent order from an earlier week at today’s prices and availability.</p>` : ''}
    ${rows ? `<ul class="catalog">${rows}</ul>` : ''}
    <p class="receipt-line"><span>Order total</span><strong>${money(total)}</strong></p>
    <p class="receipt-line"><span>Balance after order</span><strong>${money(state.wallet - total)}</strong></p>
    ${issue ? `<p class="intro">${issue}</p>` : ''}
    ${shopMessage ? `<p class="catalog-message" role="status">${shopMessage}</p>` : ''}
    <div class="actions"><button class="primary" data-action="cart-confirm" ${issue ? 'disabled' : ''}>Place order</button>
      <button class="secondary" data-action="farmer">Back to suppliers</button></div>`;
}

function previousSupplierOrder() {
  return state.supplierOrderHistory.findLast(order => gameWeek(order.day) < gameWeek(state.day));
}

function repeatSupplierOrder() {
  const previous = previousSupplierOrder();
  if (!previous || state.phase === 'open') return '';
  let added = 0;
  let unavailable = 0;
  for (const {supplier, id, quantity} of previous.lines) {
    const quote = supplierCartQuote(supplier, id);
    const available = Math.min(quantity, quote?.available ?? 0);
    unavailable += quantity - available;
    const line = state.supplierCart.find(entry => entry.supplier === supplier && entry.id === id);
    if (available <= (line?.quantity ?? 0)) continue;
    added += available - (line?.quantity ?? 0);
    if (line) line.quantity = available;
    else state.supplierCart.push({supplier, id, quantity: available});
  }
  const summary = added ? 'Previous order copied into your basket.' : 'No quantities were added to your basket.';
  return summary + (unavailable ? ' Some quantities were unavailable today.' : '');
}

function upgradesView() {
  const items = upgrades.map((upgrade, id) => {
    if (upgrade.finish && upgradeAtLimit(upgrade)) return ownedFloorRow(floorFinishes.findIndex(finish => finish.key === upgrade.finish));
    const count = upgrade.kind ? ` · ${fixtureCount(upgrade.kind)} on the floor` : '';
    const supplier = suppliers[upgrade.supplier];
    const label = upgradeAtLimit(upgrade) ? (upgrade.kind ? 'Floor full' : 'Unlocked') : upgradeRequirement(upgrade) || money(upgrade.price);
    return `<li class="catalog-row upgrade-row"><span class="${supplier?.portrait || upgrade.finish ? 'supplier-upgrade' : ''}">
      ${upgrade.finish ? `<span class="floor-sample" data-floor="${upgrade.finish}" aria-hidden="true"></span>` : ''}
      ${supplier?.portrait ? portraitView(supplier) : ''}<span><strong>${upgrade.name}</strong><small>${upgrade.description}${count}</small></span></span>
    <button class="secondary" data-action="upgrade" data-id="${id}" ${canUpgrade(upgrade) ? '' : 'disabled'}>${label}</button></li>`;
  });
  const tabs = [['fixtures', 'Fixtures', ['Fixtures']], ['inventory', 'Groceries & suppliers', ['Grocery categories', 'Suppliers']],
    ['shopfront', 'Shopfront & comfort', ['Comfort', 'Shopfront and service', 'Decor']], ['floors', 'Floors', ['Floor finishes']]];
  const {active, markup} = panelNavigation('upgrades', tabs, 'Upgrade categories');
  const groups = tabs.find(([key]) => key === active)[2].map(group =>
    `<h3>${group}</h3><ul class="catalog">${group === 'Floor finishes' ? ownedFloorRow(0) : ''}${items.filter((_, index) => upgrades[index].group === group).join('')}</ul>`
  ).join('');
  const guidance = state.phase === 'close' ? 'Your shop keeps enough money for the next shift’s groceries.' : 'Shop upgrades are available after closing.';
  return `<h2 id="dialog-title">Shop upgrades</h2><p class="intro">${guidance}</p>
    <p class="receipt-line"><span>Shop balance</span><strong>${money(state.wallet)}</strong></p>
    <p class="receipt-line"><span>Fixture spaces used</span><strong>${fixtureCount()}/${maximumFixtureSpots}</strong></p>
    ${markup}${shopMessage ? `<p class="catalog-message">${escapeText(shopMessage)}</p>` : ''}<div id="dialog-panel">${groups}</div>`;
}

function ownedFloorRow(index) {
  const finish = floorFinishes[index];
  const active = state.floorFinish === finish.key;
  return `<li class="catalog-row upgrade-row"><span class="supplier-upgrade"><span class="floor-sample" data-floor="${finish.key}" aria-hidden="true"></span>
    <span><strong>${finish.name}</strong><small>${active ? 'Installed' : 'Owned'}</small></span></span>
    <button class="secondary" data-action="floor-select" data-id="${index}" ${active ? 'disabled' : ''}>${active ? 'Installed' : 'Use floor'}</button></li>`;
}

function fixtureStorageView() {
  const full = fixtureCount() >= maximumFixtureSpots;
  const newAisle = freeFixtureSpot() >= sectionCount() * fixturesPerSection;
  const fixtures = state.fixtures.map(({spot}, index) => spot === null
    ? `<li class="catalog-row upgrade-row"><strong>${fixtureName(index)}</strong>
        <button class="secondary" data-action="layout-restore" data-id="${index}" ${full ? 'disabled' : ''}>${newAisle && !full ? 'Place in new aisle' : 'Place on floor'}</button></li>`
    : '').join('');
  return `<h2 id="dialog-title">Stored fixtures</h2>
    <p class="intro">Stock goes back to the stockroom when you store a fixture. Its restock targets stay with it.</p>
    ${full ? '<p class="note">Store a fixture to make room on the floor.</p>' : ''}
    ${fixtures ? `<ul class="catalog">${fixtures}</ul>` : '<p class="note">There are no fixtures in storage.</p>'}`;
}

function nextUnitCost(id) {
  return state.costLots[id][0]?.cost ?? products[id].cost;
}

function pricingView() {
  const active = state.phase === 'open';
  const rows = products.map((product, id) => {
    if (!productAvailable(id)) return '';
    const price = active ? retailPrice(id) : priceForOpening(id);
    const mode = state.manualPrices[id] == null ? 'Market' : 'Custom';
    return `<li class="catalog-row">
      <span class="catalog-icon" aria-hidden="true">${productShape(id)}</span>
      <span><strong>${product.name} · ${money(price)}</strong>
        <small>${mode} · Suggested ${money(retailForecast(id))} · Cost ${money(nextUnitCost(id))} · Margin ${money(price - nextUnitCost(id))}</small></span>
      <button class="secondary" data-action="price-editor" data-id="${id}" aria-label="Edit price for ${product.name.toLowerCase()}" ${active ? 'disabled' : ''}>Edit</button>
    </li>`;
  }).join('');
  return `<h2 id="dialog-title">Shelf prices</h2>
    <p class="intro">${active ? 'Prices are locked until closing.' : 'Set one price per product. Custom prices carry over to the next day.'}</p>
    <p class="intro">Margins use the oldest unsold unit’s cost. Starting inventory uses its standard wholesale value.</p>
    ${shopMessage ? `<p class="catalog-message">${shopMessage}</p>` : ''}<ul class="catalog">${rows}</ul>`;
}

function priceEditorView() {
  const product = products[priceProduct];
  const price = parseCardTotal(priceDraft);
  const cost = nextUnitCost(priceProduct);
  return `<h2 id="dialog-title">${product.name}</h2>
    <p class="receipt-line"><span>Market suggestion</span><strong>${money(retailForecast(priceProduct))}</strong></p>
    <p class="receipt-line"><span>Unit cost</span><strong>${money(cost)}</strong></p>
    <p class="receipt-line"><span>Gross profit per unit</span><strong id="price-margin">${Number.isFinite(price) ? money(price - cost) : '—'}</strong></p>
    <form class="card-terminal" id="price-entry">
      <label for="price-total">Shelf price</label>
      <div class="amount-field"><span aria-hidden="true">$</span><input id="price-total" name="total" type="text" inputmode="decimal" maxlength="7" autocomplete="off" ${priceError ? 'aria-invalid="true" aria-describedby="price-error"' : ''}></div>
      ${priceError ? `<p class="feedback" id="price-error">${priceError}</p>` : ''}
      <div class="actions">
        <button class="primary" type="submit">Save price</button>
        <button class="secondary" type="button" data-action="market-price" ${state.manualPrices[priceProduct] == null ? 'disabled' : ''}>Use market price</button>
        <button class="secondary" type="button" data-action="prices">Back</button>
      </div>
    </form>`;
}

function salesReport() {
  const rows = products.map((product, id) => ({ product, sale: state.productSales[id], passes: state.pricePasses[id] ?? 0 }));
  const sales = rows.filter(row => row.sale).sort((a, b) => (b.sale.revenue - b.sale.cost) - (a.sale.revenue - a.sale.cost));
  const recorded = sales.reduce((total, {sale}) => total + sale.revenue, 0);
  const gross = sales.reduce((total, {sale}) => total + sale.revenue - sale.cost, 0);
  const passes = rows.filter(row => row.passes).sort((a, b) => b.passes - a.passes);
  const soldRows = sales.map(({product, sale}) => `<li class="receipt-line"><span>${product.name} · ${sale.units} sold</span><strong>${money(sale.revenue - sale.cost)}</strong></li>`).join('');
  const passedRows = passes.map(({product, passes: count}) => `<li class="receipt-line"><span>${product.name}</span><strong>${count}</strong></li>`).join('');
  const reasons = [
    ['empty', 'Shelf empty'], ['stockroom', 'Stock in the back'],
    ['budget', 'Over the shopper’s budget'], ['price', 'Price too high for that item'],
  ].map(([key, label]) => {
    const counts = Object.entries(state.missedSales[key] ?? {}).sort((a, b) => b[1] - a[1]);
    if (!counts.length) return '';
    const total = counts.reduce((sum, [, quantity]) => sum + quantity, 0);
    const examples = counts.slice(0, 5).map(([id, quantity]) => products[id].name + ' ×' + quantity).join(' · ');
    return `<li class="catalog-row upgrade-row"><span><strong>${label}</strong><small>${examples}</small></span><span>${total}</span></li>`;
  }).join('');
  return `<p class="receipt-line"><span>Gross profit</span><strong>${money(gross)}</strong></p>
    ${recorded !== state.earnings ? '<p class="intro">Gross profit covers sales recorded since the pricing update.</p>' : ''}
    ${soldRows ? `<h3>Gross profit by product</h3><ul class="report-list">${soldRows}</ul>` : ''}
    <p class="receipt-line"><span>Shoppers who left after a price refusal</span><strong>${state.priceWalkouts}</strong></p>
    ${reasons ? `<h3>Why items went unsold</h3><ul class="catalog">${reasons}</ul>` : ''}
    ${passedRows ? `<h3>Items passed over on price</h3><ul class="report-list">${passedRows}</ul>` : ''}`;
}

function recordShift() {
  if (state.shiftJournal.some(shift => shift.day === state.day)) return;
  const sales = state.productSales.filter(Boolean);
  const recorded = sales.reduce((total, item) => total + item.revenue, 0);
  const gross = sales.reduce((total, item) => total + item.revenue - item.cost, 0);
  const features = featuresFor(state.day);
  state.ledger.shifts++;
  const event = eventFor(state.day);
  if (event && state.earnings > 0) state.ledger.events++;
  const picked = {};
  for (const feature of features) for (const [id, count] of Object.entries(feature.picked)) {
    picked[id] = (picked[id] ?? 0) + count;
    state.ledger.featured += count;
  }
  const topShortage = products.map((_, id) => ({
    id, units: state.nextUnmet[id] ?? 0, inStockroom: state.missedSales.stockroom?.[id] ?? 0,
  })).filter(item => item.units > 0).sort((a, b) => b.units - a.units)[0] ?? null;
  const shift = {
    day: state.day, revenue: state.earnings, gross: recorded === state.earnings ? gross : null,
    event: event?.key ?? null,
    visitors: state.served, walkouts: state.missed,
    unitsSold: products.map((_, id) => state.productSales[id]?.units ?? 0),
    lastBuyer: state.lastShopBuyer,
    storyVisitor: neighbors.findIndex(neighbor => state.storyLastDay[neighbor.name] === state.day),
    demand: products.map((_, id) => state.nextDemand[id] ?? 0),
    topShortage,
    pricePasses: products.map((_, id) => state.pricePasses[id] ?? 0),
    prices: products.map((_, id) => retailPrice(id)),
    feature: features.length ? {theme: features[0].theme, themes: features.map(feature => feature.theme), picked} : null,
    community: communityOrder(state.day)?.outcome ?? null,
    bundles: state.bundlesSold,
    bakeryPromos: {...state.bakeryPromoSales},
    shopliftLoss: state.shopliftLoss,
  };
  if (shift.storyVisitor < 0) shift.storyVisitor = null;
  state.shiftJournal = [...state.shiftJournal, shift].slice(-7);
  if (event) {
    const featured = event.items.map(id => ({id, units: state.productSales[id]?.units ?? 0}))
      .filter(item => item.units > 0).sort((a, b) => b.units - a.units)[0] ?? null;
    state.scrapbook.push(eventMemory(shift, featured));
  }
  recordWeeklyPostcard(shift);
}

function journalInsight(latest, previous) {
  if (!previous) return 'Finish another shift to compare your results.';
  const drops = products.flatMap((product, id) => {
    const before = previous.demand[id];
    const after = latest.demand[id];
    const refusedBefore = previous.pricePasses[id];
    const refusedAfter = latest.pricePasses[id];
    if (!before || !after || latest.prices[id] >= previous.prices[id] ||
        refusedAfter >= refusedBefore || refusedAfter / after >= refusedBefore / before) return [];
    return [{ product, id, before, after, refusedBefore, refusedAfter }];
  }).sort((a, b) => (b.refusedBefore - b.refusedAfter) - (a.refusedBefore - a.refusedAfter));
  if (drops.length) {
    const {product, id, before, after, refusedBefore, refusedAfter} = drops[0];
    return `${product.name} went from ${money(previous.prices[id])} to ${money(latest.prices[id])}. Price refusals fell from ${refusedBefore} of ${before} interested shoppers to ${refusedAfter} of ${after}.`;
  }
  if (latest.gross !== null && previous.gross !== null && latest.gross !== previous.gross) {
    const change = latest.gross - previous.gross;
    return `Gross profit ${change > 0 ? 'rose' : 'fell'} by ${money(Math.abs(change))} since the previous shift.`;
  }
  if (latest.walkouts !== previous.walkouts || latest.visitors !== previous.visitors) {
    return `${latest.walkouts} of ${latest.visitors} visitors left without buying this shift, compared with ${previous.walkouts} of ${previous.visitors} on the previous shift.`;
  }
  return 'Sales totaled ' + money(latest.revenue) + ' this shift and ' + money(previous.revenue) + ' on the previous shift.';
}

function shiftTakeawayView() {
  const latest = state.shiftJournal.at(-1);
  if (!latest) return '';
  const shortage = latest.topShortage;
  if (shortage) {
    const name = products[shortage.id].name;
    return `<section class="note shift-takeaway"><strong>Day ${latest.day} takeaway</strong>
      <small>${shortage.units} ${shortage.units === 1 ? 'shopper looked' : 'shoppers looked'} for ${name.toLowerCase()} when the display was out of stock.
      ${shortage.inStockroom ? 'The stockroom had enough to cover ' + shortage.inStockroom + ' of those requests when they came in.' : 'Check the restock list before the next shift.'}</small>
      <button class="secondary" data-action="restock">Review restock list</button></section>`;
  }
  return `<p class="note"><strong>Day ${latest.day} takeaway</strong><small>${state.shiftJournal.length > 1
    ? journalInsight(latest, state.shiftJournal.at(-2)) : 'Sales totaled ' + money(latest.revenue) + '.'}</small></p>`;
}

function journalView() {
  const shifts = state.shiftJournal;
  if (!shifts.length) return '<h2 id="dialog-title">Shop journal</h2><p class="note">Your first entry will appear after closing.</p>';
  const rows = [...shifts].reverse().map(shift =>
    `<tr><th scope="row">Day ${shift.day}</th><td>${money(shift.revenue)}</td><td>${shift.gross === null ? '—' : money(shift.gross)}</td><td>${shift.walkouts}/${shift.visitors}</td></tr>`
  ).join('');
  const demand = products.map((product, id) => ({
    name: product.name, count: shifts.reduce((total, shift) => total + (shift.demand[id] ?? 0), 0),
  })).filter(item => item.count > 0).sort((a, b) => b.count - a.count).slice(0, 5);
  const latest = shifts.at(-1);
  const feature = latest.feature;
  const featuredPicks = feature ? Object.entries(feature.picked).map(([id, count]) => products[id].name + ' ×' + count).join(' · ') : '';
  const {active, markup} = panelNavigation('journal', [['sales', 'Sales'], ['notes', 'Shift notes'], ['demand', 'Demand']], 'Journal sections');
  const head = `<h2 id="dialog-title">Shop journal</h2>${markup}`;
  if (active === 'sales') return head + `<div id="dialog-panel">
    <p class="intro">Last ${shifts.length} completed ${shifts.length === 1 ? 'shift' : 'shifts'} · Keeps the latest seven.</p>
    <table class="journal-table"><thead><tr><th scope="col">Shift</th><th scope="col">Sales</th><th scope="col">Gross profit</th><th scope="col">Walkouts</th></tr></thead>
      <tbody>${rows}</tbody></table>
    ${shifts.some(shift => shift.gross === null) ? '<p class="intro">A dash marks an older shift with incomplete item costs.</p>' : ''}</div>`;
  if (active === 'demand') return head + `<div id="dialog-panel">${demand.length ?
    `<h3>Most wanted across these shifts</h3><ul class="report-list">${demand.map(item => `<li class="receipt-line"><span>${item.name}</span><strong>${item.count}</strong></li>`).join('')}</ul>`
    : '<p class="intro">Demand appears here as visitors ask for groceries.</p>'}</div>`;
  return head + `<div id="dialog-panel">
    ${shiftTakeawayView()}
    ${latest.topShortage && shifts.length > 1 ? `<p class="note"><strong>What changed</strong><small>${journalInsight(latest, shifts.at(-2))}</small></p>` : ''}
    ${feature ? `<p class="note"><strong>Day ${latest.day} featured display · ${(feature.themes ?? [feature.theme]).map(theme => featureThemes[theme].name).join(' / ')}</strong>
      <small>${featuredPicks || 'No featured groceries picked.'}</small></p>` : ''}
    ${latest.community ? `<p class="note"><strong>Community order · ${latest.community}</strong></p>` : ''}
    ${latest.bundles ? `<p class="note"><strong>Bundles sold · ${latest.bundles}</strong></p>` : ''}
    ${latest.bakeryPromos && (latest.bakeryPromos.morning || latest.bakeryPromos.markdown)
      ? `<p class="note"><strong>Bakery promotions</strong><small>${latest.bakeryPromos.morning ?? 0} morning specials · ${latest.bakeryPromos.markdown ?? 0} markdown items sold</small></p>` : ''}
    ${latest.shopliftLoss ? `<p class="note"><strong>Stock lost to shoplifting · ${latest.shopliftLoss}</strong></p>` : ''}
    </div>`;
}

function awardDepartmentReputation() {
  if (state.departmentDay === state.day) return;
  state.departmentDay = state.day;
  const results = {};
  for (const [id, product] of products.entries()) {
    const category = categoryFor(id);
    if (!state.categories.includes(category)) continue;
    const row = results[category] ??= { fair: 0, shortages: 0, refusals: 0 };
    const suggested = state.marketOpeningPrices?.[id] ?? product.price;
    const fairLimit = Math.min(suggested + 25, priceStep(product.price * 1.13));
    if (retailPrice(id) <= fairLimit) row.fair += state.productSales[id]?.units ?? 0;
    row.shortages += state.nextUnmet[id] ?? 0;
    row.refusals += state.pricePasses[id] ?? 0;
  }
  state.departmentGains = {};
  for (const [category, {fair, shortages, refusals}] of Object.entries(results)) {
    const prior = state.departmentPoints[category] ?? 0;
    if (!fair || shortages > fair * 2 || refusals > fair) continue;
    const earned = fair >= 2 && shortages <= fair && !refusals ? 2 : 1;
    const gain = Math.min(earned, departmentRanks.at(-1).points - prior);
    if (gain <= 0) continue;
    state.departmentPoints[category] = prior + gain;
    state.departmentGains[category] = gain;
  }
}

function departmentsView() {
  const rows = state.categories.map(category => {
    const points = state.departmentPoints[category] ?? 0;
    const rank = departmentRanks.filter(level => points >= level.points).at(-1);
    const next = departmentRanks.find(level => points < level.points);
    const gain = state.departmentGains[category] ?? 0;
    return `<li class="catalog-row upgrade-row">
      <span><strong>${category}</strong><small>${rank.name}${next ? ' · ' + (next.points - points) + ' to ' + next.name : ''}
        ${!departmentAvailable(category) ? ' · Needs a display fixture' : ''}</small></span>
      <span>${points} pts${gain ? ' · +' + gain : ''}</span></li>`;
  }).join('');
  return `<h2 id="dialog-title">Department reputation</h2>
    <p class="intro">Sell fairly priced goods to earn a reputation. Shortages and price refusals can slow progress. Points are awarded at closing.</p>
    <p class="intro">At 3 points, a department can bring in a shopper who wants those goods. Up to two extra shoppers can visit per day.</p>
    <ul class="catalog">${rows}</ul>
    <button class="secondary" data-action="specialties">Shop specialties</button>`;
}

function closeView() {
  const buyers = state.served - state.missed;
  const shortages = products.map((product, id) => ({name: product.name, quantity: state.nextUnmet?.[id] ?? 0}))
    .filter(item => item.quantity > 0).sort((a, b) => b.quantity - a.quantity).slice(0, 3);
  const shortfall = shortages.length
    ? '<p class="note"><strong>Unmet demand</strong><small>' + shortages.map(item => item.name + ' ×' + item.quantity).join(' · ') + '</small></p>'
    : '';
  const order = preorderFor(state.day);
  const reputation = Object.entries(state.departmentGains).map(([category, gain]) => category + ' +' + gain).join(' · ');
  return `<h2 id="dialog-title">Closing time</h2><p class="intro">${buyers} of ${state.served} neighbors bought groceries today.</p>
    <p class="receipt-line"><span>Today’s sales</span><strong>${money(state.earnings)}</strong></p>${shortfall}
    ${state.shopliftLoss ? `<p class="note"><strong>Stock lost to shoplifting · ${state.shopliftLoss}</strong></p>` : ''}
    ${salesReport()}
    ${reputation ? `<p class="note"><strong>Department reputation gained</strong><small>${reputation}</small></p>` : ''}
    ${order ? `<p class="note"><strong>Preorder · ${order.outcome}</strong>${describePreorder(order)}</p>` : ''}
    ${shiftLengthView()}
    ${state.stockJobs.length ? '<p class="intro">Waiting for the last stockroom trips to finish.</p>' : ''}
    <div class="actions">
      <button class="secondary" data-action="planner">Shop planner</button>
      <button class="secondary" data-action="upgrades">Shop upgrades</button>
      <button class="secondary" data-action="prices">Shelf prices</button>
      <button class="secondary" data-action="departments">Departments</button>
      <button class="secondary" data-action="restock">Restock list</button>
      <button class="secondary" data-action="journal">Shop journal</button>
      ${eventFor(state.day) ? '<button class="secondary" data-action="scrapbook">Shop scrapbook</button>' : ''}
      <button class="secondary" data-action="edit-layout" ${layoutAvailable() ? '' : 'disabled'}>Edit layout</button>
      <button class="primary" data-action="next" ${state.stockJobs.length || ['setup','open'].includes(currentWeekend()?.stage) ? 'disabled' : ''}>Start day ${state.day + 1}</button>
      ${ledgerLevel() >= 3 && [0, 6].includes(state.day % 7) ? '<button class="secondary" data-action="market">Weekend markets</button>' : ''}
    </div>`;
}

function boardView() {
  const visitors = lineup();
  const request = visitors.find(neighbor => neighbor.request && !state.recipes.includes(neighbor.name));
  const notes = [request ? `<p class="note"><strong>${request.name}’s request</strong>${request.request}</p>` : ''];
  if (state.lanternSoup?.recipeDay) notes.push('<p class="note"><strong>Mina’s Lantern Soup</strong><small>Simmer chopped tomatoes until soft. Tear in basil just before serving, then dip toasted sourdough into the bowl.</small></p>');
  for (const name of [...state.recipes].reverse()) {
    const neighbor = recipeNeighbors.find(person => person.name === name);
    if (!neighbor) continue;
    notes.push(`<p class="note"><strong>${neighbor.recipe}</strong><small>${neighbor.directions}</small></p>`);
  }
  const wishes = visitors.map(neighbor =>
    `<p class="note"><strong>${neighbor.name} · Budget ${money(shopperBudget(neighbor.index))}</strong><small>${personalityFor(neighbor.index).name} · ${personalityFor(neighbor.index).note}</small><small>${wishList(neighbor.index).map(id => products[id].name).join(', ')}</small></p>`
  ).join('');
  const stories = storyNeighbors.filter(neighbor =>
    (state.storyProgress[neighbor.name] ?? 0) > 0 || recipeNeighbors.includes(neighbor) && state.day >= regularProfiles[neighbor.name].day
  ).map(neighbor =>
    `<button class="secondary story-button" data-action="story" data-id="${neighbors.indexOf(neighbor)}">${portraitView(regularProfiles[neighbor.name])}<span>${neighbor.name} · ${state.storyProgress[neighbor.name] ?? 0}/${regularStories[neighbor.name].length}</span></button>`
  ).join('');
  const conversations = state.recentShopperRemarks.map(({index, day, remark}) =>
    `<p class="note"><strong>${neighbors[index].name} · Day ${day}</strong><small>“${escapeText(remark)}”</small></p>`).join('');
  const letters = (state.letterBoard ? state.neighborLetters : state.neighborLetters.slice(0, 2)).map(({index, title, day, remark}) =>
    `<li class="neighbor-letter"><strong>${escapeText(title)}</strong><p>${escapeText(remark)}</p><small>${neighbors[index].name} · Day ${day}</small></li>`).join('');
  const celebrations = storyNeighbors.filter(neighbor => state.celebrations[neighbor.name])
    .map(neighbor => celebrationNote(neighbor.name)).join('');
  const tabs = [['stories', 'Regulars'], ['requests', 'Recipes & requests'], ['wishes', 'Wish lists']];
  const {active, markup} = panelNavigation('board', tabs, 'Noticeboard sections');
  const head = `<h2 id="dialog-title">Noticeboard</h2>${markup}`;
  if (active === 'wishes') return head + `<div id="dialog-panel">${wishes || '<p class="intro">No shoppers are expected yet.</p>'}</div>`;
  if (active === 'requests') return head + `<div id="dialog-panel">
    ${followupRows() ? '<h3>Follow-up requests</h3>' + followupRows() : ''}
    ${notes.some(Boolean) ? '<h3>Recipes and requests</h3>' + notes.join('') : '<p class="intro">Serve neighbors to find requests and earn recipes.</p>'}</div>`;
  return head + `<div id="dialog-panel"><h3>Regulars’ stories</h3>
    ${stories ? `<div class="actions">${stories}</div>` : '<p class="intro">Stories appear here as you get to know your regulars.</p>'}
    ${celebrations ? '<h3>Neighbor celebrations</h3>' + celebrations : ''}
    ${letters ? `<h3>${state.letterBoard ? 'Letter archive' : 'Recent letters'}</h3><ul class="neighbor-letters">${letters}</ul>` : ''}
    ${conversations ? '<h3>Recent conversations</h3>' + conversations : ''}
    </div>`;
}

function followupRows() {
  return state.followups.flatMap((request, index) => request && request.stage !== 'done' ?
    [`<div class="note followup-note"><strong>${neighbors[index].name} · ${regularFollowups[index].title}</strong>
      <small>Stock ${products[request.id].name.toLowerCase()} for a visit starting Day ${request.day}.</small>
      ${request.stage === 'offered' ? `<button class="secondary" data-action="accept-followup" data-id="${index}">Accept request</button>` : '<small>Accepted</small>'}</div>`] : []).join('');
}

function nextChapter(name) {
  const profile = regularProfiles[name];
  if (!profile || state.day < profile.day || state.storyLastDay[name] === state.day) return null;
  return regularStories[name]?.[state.storyProgress[name] ?? 0];
}

function storyView() {
  const {name} = neighbors[storyReader];
  const profile = regularProfiles[name];
  const chapters = regularStories[name];
  const heard = state.storyProgress[name] ?? 0;
  const notes = chapters.slice(0, heard).map(chapter =>
    `<p class="note"><strong>${chapter.title}</strong><small>“${chapter.text}”</small></p>`
  ).join('');
  const followup = state.followups[storyReader]?.stage === 'done' ? regularFollowups[storyReader] : null;
  return `<h2 id="dialog-title">${name}’s stories</h2>
    <div class="customer-message regular-profile">${portraitView(profile)}<div><strong>${profile.role}</strong><p class="intro">${heard} of ${chapters.length} chapters heard.</p></div></div>
    ${notes || `<p class="intro">Complete a checkout for ${name} to hear the first chapter.</p>`}
    ${celebrationNote(name)}
    ${followup ? `<p class="note"><strong>${followup.title}</strong><small>“${followup.story}”</small><small>${followup.recipe}</small>
      ${storyReader === 2 ? '<small>Jo’s herb pot is available in Edit Layout.</small>' : ''}</p>` : ''}
    <div class="actions"><button class="secondary" data-action="board">Back to Noticeboard</button></div>`;
}

function celebrationNote(name) {
  const day = state.celebrations[name];
  if (!day) return '';
  const {title, note, gift} = neighborCelebrations[name];
  return `<div class="note celebration-note">${portraitView(regularProfiles[name])}<div>
    <strong>${title}</strong><small>${name} · Day ${day}</small><p>${note}</p>
    ${gift ? `<small>${decorNames[gift]} is available in Storefront decorations.</small>
      <button class="secondary" data-action="storefront">Visit storefront</button>` : ''}</div></div>`;
}

function celebrateNeighbor(name) {
  const chapters = regularStories[name];
  if (!chapters || (state.storyProgress[name] ?? 0) < chapters.length || state.celebrations[name]) return '';
  state.celebrations[name] = state.day;
  return name + ' left a celebration on the Noticeboard.';
}

function advanceDepartures() {
  const messages = [];
  const shoppers = lineup();
  while (state.served < shoppers.length) {
    if (state.pickupSales[state.served] || shopliftAt(state.served, 'paid') || shopliftAt(state.served, 'left')) {
      if (shopliftAt(state.served, 'left')) state.missed++;
      state.served++;
      continue;
    }
    const neighbor = shoppers[state.served];
    if (neighbor.basket.length || !activeShoppers.get(state.served)?.ready) break;
    const pricePass = state.priceChecks[neighbor.index]?.length > 0;
    if (pricePass) state.priceWalkouts++;
    messages.push(neighbor.name + (pricePass ? ' left after checking prices.' : ' left without buying.'));
    state.served++;
    state.missed++;
  }
  if (state.served === shoppers.length) {
    state.phase = 'close';
    for (const id of [...state.playerStock]) returnBasketItem(id);
    awardDepartmentReputation();
    recordShift();
  }
  return messages;
}

function finishSale(neighbor) {
  void departWithGroceries(activeShoppers.get(state.served), neighbor.basket);
  printRegisterReceipt(basketTotal(neighbor), neighbor.basket.length);
  const message = creditShopSale(neighbor);
  state.scanned = [];
  state.bagged = [];
  state.change = 0;
  state.served++;
  return [message, ...advanceDepartures()].filter(Boolean).join(' ');
}

function creditShopSale(neighbor) {
  const total = basketTotal(neighbor);
  const suggestion = state.shopSuggestions[neighbor.index];
  if (neighbor.basket.includes(suggestion)) state.shopperTastes[neighbor.index] = {id: suggestion, day: state.day, market: false};
  state.lastShopBuyer = neighbor.index;
  for (const id of neighbor.basket) recordProductSale(id, salePrice(neighbor, id), orderedDayOld(neighbor.index, id));
  const promo = state.bakeryPromos[neighbor.index];
  if (promo) {
    const units = neighbor.basket.filter(id => hasBakeryDiscount(neighbor, id)).length;
    state.bakeryPromoSales[promo.kind] = (state.bakeryPromoSales[promo.kind] ?? 0) + units;
  }
  if (state.bundleOrders[neighbor.index]) {
    state.bundlesSold++;
    state.ledger.bundles++;
  }
  state.ledger.seasonal += neighbor.basket.filter(id => products[id].seasonal).length;
  const department = specialties.find(option => option.key === state.specialty)?.category;
  if (department) state.ledger.specialty[department] = (state.ledger.specialty[department] ?? 0) +
    neighbor.basket.filter(id => categoryFor(id) === department).length;
  state.earnings += total;
  state.wallet += total;
  let communityFulfilled = false;
  for (const preorder of pickupOrders(state.day).filter(order => order.shopper === neighbor.index)) {
    preorder.outcome = preorder.items.every(id => neighbor.basket.includes(id)) ? 'fulfilled' : 'missed';
    if (preorder === communityOrder(state.day)) communityFulfilled = preorder.outcome === 'fulfilled';
    if (preorder.outcome === 'fulfilled') {
      state.ledger[preorder === communityOrder(state.day) ? 'community' : 'preorders']++;
      rememberShopper(neighbor.index, 'pickup');
      if (preorder.story === 'lantern-soup') state.lanternSoup ??= {day: state.day};
    }
  }
  const questMessage = advanceWeeklyQuest(neighbor, communityFulfilled);
  const followup = activeFollowup(neighbor.index);
  let followupMessage = '';
  if (followup && neighbor.basket.includes(followup.id)) {
    followup.stage = 'done';
    rememberShopper(neighbor.index, 'followup');
    followupMessage = 'A follow-up story from ' + neighbor.name + ' is in the Noticeboard.';
  } else if (communityFulfilled) {
    followupMessage = startFollowup(neighbor.index);
  }
  const request = recipeNeighbors.find(person => person.name === neighbor.name)?.basket;
  const newRecipe = request?.every(id => neighbor.basket.includes(id)) && !state.recipes.includes(neighbor.name);
  if (newRecipe) {
    state.recipes.push(neighbor.name);
    rememberShopper(neighbor.index, 'recipe');
  }
  if (eventFor(state.day)?.items.some(id => neighbor.basket.includes(id)) && state.shopperMemories[neighbor.index]?.day !== state.day) {
    rememberShopper(neighbor.index, 'event');
  }
  const chapter = nextChapter(neighbor.name);
  if (chapter) {
    state.storyProgress[neighbor.name] = (state.storyProgress[neighbor.name] ?? 0) + 1;
    state.storyLastDay[neighbor.name] = state.day;
  }
  const saleMessage = newRecipe ? `${neighbor.name} pinned a new recipe to the noticeboard.` : `${neighbor.name} paid ${money(total)}.`;
  const storyMessage = chapter ? `A new story from ${neighbor.name} is in the Noticeboard.` : '';
  return [saleMessage, storyMessage, celebrateNeighbor(neighbor.name), questMessage, followupMessage].filter(Boolean).join(' ');
}

function printRegisterReceipt(total, count) {
  clearTimeout(printTimer);
  printedReceipt.hidden = true;
  // Restart the paper feed if the previous receipt is still on screen.
  void printedReceipt.offsetWidth;
  printedReceipt.innerHTML = `<span class="printed-lines" style="--receipt-lines:${count}"></span><strong>${money(total)}</strong>`;
  printedReceipt.hidden = false;
  shopAudio.play('print');
  printTimer = setTimeout(() => { printedReceipt.hidden = true; }, 2300);
}

function stockOne(index, product) {
  if (!isStockable(index, product)) return '';
  const fixture = state.fixtures[index];
  state.delivery[product]--;
  fixture.items.push(product);
  fixture.targets = countItems(fixture.items);
  shopAudio.play('cardboard');
  return `${products[product].name} placed in ${fixtureName(index)}.`;
}

function handleAction(action, id) {
  paymentFeedback = '';
  switch (action) {
    case 'toggle-register-lamp':
      if (!state.registerLamp || layoutTool || state.phase === 'prep') return '';
      state.registerLampLit = !state.registerLampLit;
      return state.registerLampLit ? 'Register lamp switched on.' : 'Register lamp switched off.';
    case 'recommend-shop': {
      const shopper = activeShoppers.get(shopperConversation?.position);
      if (dialogView !== 'shopper-chat' || !shopAlternatives(shopper).includes(id)) return '';
      state.orders[shopper.neighborIndex].push(id);
      state.shopSuggestions[shopper.neighborIndex] = id;
      shopperConversation.reply = 'That sounds good. I’ll try the ' + products[id].name.toLowerCase() + '.';
      return shopperConversation.reply;
    }
    case 'photo-save':
      if (dialogView !== 'photo' || !photoDraft || photoAlreadySaved(photoDraft.memory)) return '';
      state.scrapbook.push(structuredClone(photoDraft.memory));
      dialogPanels.scrapbook = 'photos';
      return 'Photo saved to the scrapbook.';
    case 'cart-repeat':
      return repeatSupplierOrder();
    case 'set-evening-special':
    case 'clear-evening-special': {
      if (!shopFeatureAvailable('evening-special') || (state.phase === 'open' && shopLight() === 'evening')) return '';
      const day = planningDay();
      if (action === 'clear-evening-special') {
        if (state.eveningSpecial?.day !== day) return '';
        state.eveningSpecial = null;
        return 'Evening special cleared.';
      }
      if (!products[id] || !productAvailable(id, day) || stockOnShelves(id) <= 0) return '';
      state.eveningSpecial = {day, id};
      return products[id].name + ' selected for the Day ' + day + ' evening special.';
    }
    case 'draft-restock':
      return draftRestockBasket();
    case 'save-store-sign': {
      const name = typeof id?.name === 'string' ? id.name.trim().slice(0, 28) : '';
      if (!name || !Object.hasOwn(storeSignStyles, id.sign)) return '';
      state.storeName = name;
      state.storeSignStyle = id.sign;
      return name + ' sign installed.';
    }
    case 'toggle-guide':
      if (!state.guidedStart || state.day > guidedHints.length) return '';
      state.guideHidden = !state.guideHidden;
      return state.guideHidden ? 'Guide hidden.' : 'Guide shown.';
    case 'shift-length':
      if (![0, 1].includes(id) || Boolean(id) === state.quietShifts) return '';
      state.quietShifts = Boolean(id);
      return (state.quietShifts ? 'Quiet' : 'Regular') + ' shift selected for Day ' + (state.phase === 'prep' ? state.day : state.day + 1) + '.';
    case 'toggle-day-old':
      state.dayOldMarkdown = !state.dayOldMarkdown;
      return 'Day-old markdown turned ' + (state.dayOldMarkdown ? 'on.' : 'off.');
    case 'donate-day-old':
      return donateDayOld();
    case 'toggle-markdown':
      if (!state.bakeryExpansion) return '';
      state.bakeryMarkdown = !state.bakeryMarkdown;
      return 'Closing markdown turned ' + (state.bakeryMarkdown ? 'on.' : 'off.');
    case 'toggle-shoplifting': {
      state.shoplifting = !state.shoplifting;
      const attempt = state.shopliftAttempt;
      if (!state.shoplifting && attempt?.status === 'leaving') {
        attempt.status = 'cancelled';
        const shopper = activeShoppers.get(attempt.position);
        if (shopper) removeShopliftTarget(shopper);
      }
      return 'Shoplifting turned ' + (state.shoplifting ? 'on.' : 'off.');
    }
    case 'catch-shopper': {
      const shopper = activeShoppers.get(id);
      if (state.phase !== 'open' || dialog.open || !shopper?.catchButton || !shopliftAt(id, 'leaving')) return '';
      state.shopliftAttempt.status = 'caught';
      removeShopliftTarget(shopper);
      return lineup()[id].name + ' is returning to the register to pay.';
    }
    case 'select-look': {
      if (dialogView !== 'appearance') return '';
      const look = grocerLooks[id];
      if (!look) return '';
      state.grocerLook = look.key;
      return 'Appearance set to ' + look.label + '.';
    }
    case 'unpack':
      if (state.phase !== 'prep' || state.unpacked) return '';
      state.unpacked = true;
      shopAudio.play('cardboard');
      return 'Delivery unpacked.';
    case 'stock':
      return stockOne(selectedFixture, id);
    case 'basket-take':
      if (state.phase !== 'open' || !playerAtStockroom() || !productAvailable(id) ||
          availableRoomStock(id) <= 0 || state.playerStock.length >= playerBasketCapacity) return '';
      state.delivery[id]--;
      state.playerStock.push(id);
      shopAudio.play('cardboard');
      return products[id].name + ' added to your basket.';
    case 'basket-return':
      if (state.phase !== 'open' || !playerAtStockroom() || !returnBasketItem(id)) return '';
      return products[id].name + ' returned to the stockroom.';
    case 'basket-stock': {
      let queued = 0;
      for (const product of state.playerStock) {
        if (addStockJob(id, product, 'player', true)) queued++;
      }
      if (!queued) return '';
      checkoutApproach = null;
      queuedWalk = walkTarget = null;
      return `Taking ${queued} ${queued === 1 ? 'item' : 'items'} to ${fixtureName(id)}.`;
    }
    case 'refill-first': {
      const fixture = state.fixtures[selectedFixture];
      if (!fixture || fixture.spot === null || state.phase === 'close') return '';
      fixture.refillFirst = !fixture.refillFirst;
      return fixtureName(selectedFixture) + (fixture.refillFirst ? ' will be refilled first.' : ' returned to normal refill priority.');
    }
    case 'restock-place': {
      if (!restockPlan().some(row => row.id === id && row.move > 0)) return '';
      const destination = restockDestination(id);
      if (destination === undefined) return '';
      if (state.phase === 'prep') return stockOne(destination, id);
      if (!addStockJob(destination, id, 'player')) return '';
      return `${products[id].name} queued for ${fixtureName(destination)}.`;
    }
    case 'restock-fill': {
      if (!canFillFromStockroom()) return '';
      const {moves} = stockroomFillPlan();
      if (!moves.length) return '';
      let total = 0;
      for (const {index, id: product, units} of moves) {
        state.delivery[product] -= units;
        state.fixtures[index].items.push(...Array(units).fill(product));
        total += units;
      }
      shopAudio.play('cardboard');
      return `Moved ${total} ${total === 1 ? 'grocery' : 'groceries'} from the stockroom to your displays.`;
    }
    case 'return-stock': {
      const items = state.fixtures[selectedFixture]?.items;
      const index = items?.indexOf(id) ?? -1;
      if (state.phase !== 'prep' || index < 0) return '';
      items.splice(index, 1);
      state.delivery[id]++;
      state.fixtures[selectedFixture].targets = countItems(items);
      shopAudio.play('cardboard');
      return `${products[id].name} returned to the crate.`;
    }
    case 'open': {
      if (state.phase !== 'prep' || !state.unpacked || totalDisplayedStock() < minimumDisplay) return '';
      for (const feature of featuresFor(state.day)) {
        feature.items = tableFeatureProducts(feature);
        feature.picked = {};
      }
      state.visitors = visitorPlan();
      state.shiftElapsed = 0;
      state.shiftPeriod = state.quietShifts || (state.guidedStart && state.day === 1) ? 12500 : 20500;
      state.picked = state.visitors.map(() => []);
      state.pickupSales = [];
      state.shopliftAttempt = null;
      state.shopliftLoss = 0;
      state.latestCategory = null;
      state.orders = neighbors.map(() => null);
      state.eveningPrices = [];
      state.bundleOrders = [];
      state.bakeryPromos = [];
      state.dayOldOrders = [];
      state.bakeryPromoSales = {};
      state.bundlesSold = 0;
      state.marketOpeningPrices = products.map((_, id) => retailForecast(id));
      state.retailPrices = state.marketOpeningPrices.map((price, id) => state.manualPrices[id] ?? price);
      state.nextDemand = [];
      state.nextUnmet = [];
      state.phase = 'open';
      return 'Shop opened.';
    }
    case 'scan': {
      const neighbor = lineup()[state.served];
      if (!activeShoppers.get(state.served)?.ready || !state.picked[state.served].includes(id) || !neighbor.basket.includes(id) || state.scanned.includes(id)) return '';
      state.scanned.push(id);
      shopAudio.play('scan');
      shopAudio.haptic?.('scan');
      return `${products[id].name} scanned.`;
    }
    case 'bag': {
      const neighbor = lineup()[state.served];
      if (!activeShoppers.get(state.served)?.ready || state.scanned.length !== neighbor.basket.length) return '';
      const remaining = neighbor.basket.filter(item => !state.bagged.includes(item));
      if (!remaining.includes(id)) return '';
      const heaviest = Math.max(...remaining.map(item => products[item].weight));
      if (products[id].weight < heaviest) {
        const nextProduct = products[remaining.find(item => products[item].weight === heaviest)];
        paymentFeedback = `Try bagging the ${nextProduct.name.toLowerCase()} first.`;
        return paymentFeedback;
      }
      state.bagged.push(id);
      shopAudio.play('bag');
      return `${products[id].name} bagged.`;
    }
    case 'change':
    case 'clear':
    case 'card':
    case 'cash': {
      const neighbor = lineup()[state.served];
      if (!activeShoppers.get(state.served)?.ready || state.bagged.length !== neighbor.basket.length) return '';
      if (neighbor.payment !== (action === 'card' ? 'card' : 'cash')) return '';
      const total = basketTotal(neighbor);
      if (action === 'change') {
        if (!denominations.includes(id) || state.change + id > cashReceived(total)) return '';
        state.change += id;
        const left = cashReceived(total) - total - state.change;
        return money(state.change) + ' selected. ' + (left < 0 ? money(-left) + ' over.' : left > 0 ? money(left) + ' still to give.' : 'Exact change selected.');
      }
      if (action === 'clear') {
        state.change = 0;
        return 'Change cleared.';
      }
      if (action === 'cash' && state.change !== cashReceived(total) - total) {
        paymentFeedback = 'Try again. Subtract the basket total from the cash received.';
        return paymentFeedback;
      }
      if (action === 'card' && id !== total) {
        paymentFeedback = Number.isNaN(id) ? 'Enter a dollar amount with up to two decimal places.' : 'The amount must match the receipt total.';
        return paymentFeedback;
      }
      return finishSale(neighbor);
    }
    case 'buy-seasonal': {
      const offer = seasonalCrateOffer();
      if (offer?.id !== id || !canBuySeasonalCrate(offer)) return '';
      receiveSupplierStock(seasonalSupplier, id, seasonalCrateSize, offer.cost / seasonalCrateSize);
      return `${products[id].name} crate added to the stockroom.`;
    }
    case 'buy':
    case 'restock-buy': {
      let supplier = selectedSupplier;
      if (action === 'restock-buy') {
        if (!restockPlan().some(row => row.id === id && row.order > 0)) return '';
        supplier = supplierOptions(id)[0]?.index;
        if (supplier === undefined) return '';
      }
      if (!canBuyStock(id, supplier)) return '';
      const offer = supplierOffer(id, supplier);
      receiveSupplierStock(supplier, id, 1, offer.cost);
      return `${products[id].name} ordered from ${suppliers[supplier].name} for ${money(offer.cost)}.`;
    }
    case 'cart-add':
    case 'cart-remove': {
      if (!Number.isSafeInteger(id) || id < 0) return '';
      const supplier = Math.floor(id / products.length);
      const product = id % products.length;
      const existing = state.supplierCart.find(line => line.supplier === supplier && line.id === product);
      if (action === 'cart-remove') {
        if (!existing) return '';
        if (--existing.quantity === 0) state.supplierCart = state.supplierCart.filter(line => line !== existing);
        return products[product].name + ' quantity updated.';
      }
      const quote = supplierCartQuote(supplier, product);
      if (!quote || (existing?.quantity ?? 0) >= quote.available) return '';
      if (existing) existing.quantity++;
      else state.supplierCart.push({supplier, id: product, quantity: 1});
      return products[product].name + ' added to the order basket.';
    }
    case 'cart-confirm': {
      const lines = supplierCartLines();
      const {total, issue} = supplierCartReview(lines);
      if (issue) return '';
      for (const {supplier, id: product, quantity, quote} of lines) {
        receiveSupplierStock(supplier, product, quantity * quote.pack, quote.price / quote.pack);
      }
      const order = {day: state.day, lines: state.supplierCart.map(line => ({...line}))};
      const earlier = previousSupplierOrder();
      state.supplierOrderHistory = earlier ? [earlier, order] : [order];
      state.supplierCart = [];
      return 'Order placed for ' + money(total) + '. Stock is in the stockroom.';
    }
    case 'set-price':
    case 'market-price': {
      if (state.phase === 'open' || !productAvailable(priceProduct)) return '';
      if (action === 'set-price' && (!Number.isInteger(id) || id < 1 || id > 99999)) {
        priceError = 'Enter a price from $0.01 to $999.99.';
        return '';
      }
      state.manualPrices[priceProduct] = action === 'set-price' ? id : null;
      const product = products[priceProduct].name;
      return action === 'set-price' ? product + ' priced at ' + money(id) + '.' : product + ' returned to market pricing.';
    }
    case 'preorder': {
      if (state.phase === 'open' || preorderFor(state.day + 1)) return '';
      const proposal = preorderProposal(state.day + 1);
      if (communityOrder(proposal.day)?.shopper === proposal.shopper) return '';
      state.preorders.push(proposal);
      return neighbors[proposal.shopper].name + '’s preorder accepted for tomorrow.';
    }
    case 'accept-weekly': {
      const week = gameWeek(state.day);
      if (!weeklyQuestsUnlocked() || currentQuestProgress() || (state.phase === 'close' && state.day % 7 === 0)) return '';
      archiveWeeklyQuest(state.day);
      state.weeklyQuest = {week, count: 0, paid: false};
      return weeklyQuestFor(state.day).name + ' accepted.';
    }
    case 'accept-followup': {
      const request = state.followups[id];
      if (request?.stage !== 'offered') return '';
      request.stage = 'accepted';
      if (state.phase !== 'prep') request.day = Math.max(request.day, state.day + 1);
      return neighbors[id].name + '’s follow-up request accepted.';
    }
    case 'build-project': {
      const project = shopProjects[id];
      if (!project || !canBuildProject(project)) return '';
      state.wallet -= project.price;
      const spot = freeFixtureSpot();
      state.fixtures.push({kind: project.kind, items: [], targets: {}, spot});
      openAisleFor(spot);
      return project.name + ' built in Aisle ' + (fixtureSection(state.fixtures.length - 1) + 1) + '.';
    }
    case 'specialize': {
      const option = specialties[id];
      if (state.phase === 'open' || !option || !specialtyAvailable(option) || state.specialty === option.key) return '';
      state.specialty = option.key;
      return option.name + ' is active.';
    }
    case 'join-market': {
      const venue = weekendVenues[id];
      if (!venue || !venueUnlocked(id) || !canJoinWeekend() || state.wallet < venue.fee) return '';
      state.wallet -= venue.fee;
      stallDecorTool = null;
      stallDecorSource = marketArrangeSlot = null;
      stallUndo.length = 0;
      previewStallSetup = false;
      dialogPanels['market-setup'] = 'stock';
      state.weekend = {week: gameWeek(state.day), venue: id, stage: 'setup', items: [], front: null, visited: 0, sold: 0, revenue: 0, cost: 0, request: null};
      return 'Stall reserved at ' + venue.name + '.';
    }
    case 'accept-activity': {
      const market = currentWeekend();
      if (market?.stage !== 'setup' || market.activity) return '';
      market.activity = {count: 0, paid: false};
      return weekendVenues[market.venue].activity.name + ' joined.';
    }
    case 'stall-upgrade': {
      const upgrade = stallUpgrades[id];
      if (!upgrade || ledgerLevel() < 3 || state.phase !== 'close' || currentWeekend()?.stage === 'open' || state.wallet < upgrade.price) return '';
      const owned = state.stallUpgrades[upgrade.key] ?? 0;
      if (owned >= upgrade.limit) return '';
      state.wallet -= upgrade.price;
      state.stallUpgrades[upgrade.key] = owned + 1;
      return upgrade.name + ' added to the stall.';
    }
    case 'storefront-place':
      return state.phase === 'open' || !storefrontDecorationAvailable(storefrontDecorTool) ? ''
        : placeDecoration(state.storefrontDecor, id, storefrontDecorTool, storefrontDecor.spots[id]?.[0]);
    case 'postcard-register':
      return displayPostcard(id, 'register');
    case 'postcard-storefront':
      return displayPostcard(id, 'storefront');
    case 'vendor-trade':
      return makeVendorTrade(id);
    case 'save-stall-setup': {
      const market = currentWeekend();
      if (market?.stage !== 'setup') return '';
      state.stallSetups[market.venue] = stallLayoutSnapshot(market);
      return 'Saved your setup for ' + weekendVenues[market.venue].name + '.';
    }
    case 'load-stall-setup':
      return loadStallSetup(currentWeekend());
    case 'undo-stall':
      return undoStallPlacement();
    case 'stall-decor-place': {
      const market = currentWeekend();
      if (market?.stage !== 'setup' || !stallDecor.spots[id]) return '';
      const placements = state.marketDecor[market.venue] ??= {};
      if (stallDecorTool) return placeDecoration(placements, id, stallDecorTool, stallDecor.spots[id][0]);
      const from = stallDecorSource;
      if (from === null || from === id || !placements[from]) return '';
      const moving = placements[from];
      if (placements[id]) placements[from] = placements[id];
      else delete placements[from];
      placements[id] = moving;
      stallDecorSource = null;
      return 'Moved ' + decorNames[moving] + ' to ' + stallDecor.spots[id][0].toLowerCase() + '.';
    }
    case 'remove-stall-decor': {
      const market = currentWeekend();
      const placements = state.marketDecor[market?.venue];
      if (market?.stage !== 'setup' || stallDecorSource === null || !placements?.[stallDecorSource]) return '';
      const kind = placements[stallDecorSource];
      delete placements[stallDecorSource];
      stallDecorSource = null;
      return 'Removed ' + decorNames[kind] + '.';
    }
    case 'stall-front-spot': {
      const market = currentWeekend();
      if (market?.stage !== 'setup' || !stallFeatureSpots[id]) return '';
      market.frontSpot = id;
      return 'Featured display position set to ' + stallFeatureSpots[id][0].toLowerCase() + '.';
    }
    case 'return-stall-slot': {
      const market = currentWeekend();
      const item = market?.items[marketArrangeSlot];
      if (market?.stage !== 'setup' || !Number.isInteger(item)) return '';
      market.items[marketArrangeSlot] = null;
      if (market.front === item && !market.items.includes(item)) market.front = null;
      marketArrangeSlot = null;
      state.delivery[item]++;
      return products[item].name + ' returned to the stockroom.';
    }
    case 'pack-stall':
    case 'unpack-stall': {
      const market = currentWeekend();
      if (market?.stage !== 'setup' || !products[id]) return '';
      if (action === 'pack-stall') {
        if (stallStock(market).length >= stallCapacity() || availableRoomStock(id) <= 0) return '';
        state.delivery[id]--;
        const openSlot = market.items.indexOf(null);
        const pickedSlot = marketArrangeSlot !== null && !Number.isInteger(market.items[marketArrangeSlot]);
        const destination = pickedSlot ? marketArrangeSlot : openSlot < 0 ? market.items.length : openSlot;
        while (market.items.length <= destination) market.items.push(null);
        market.items[destination] = id;
        if (pickedSlot) marketArrangeSlot = null;
        return products[id].name + ' packed in slot ' + (destination + 1) + '.';
      }
      if (!takeStallItem(market, id)) return '';
      if (!Number.isInteger(market.items[marketArrangeSlot])) marketArrangeSlot = null;
      state.delivery[id]++;
      return products[id].name + ' returned to the stockroom.';
    }
    case 'swap-stall': {
      const market = currentWeekend();
      const from = marketArrangeSlot;
      if (market?.stage !== 'setup' || !Number.isInteger(market.items[from]) || !Number.isInteger(id) ||
          id < 0 || id >= stallCapacity() || from === id) return '';
      const item = market.items[from];
      while (market.items.length <= id) market.items.push(null);
      market.items[from] = market.items[id];
      market.items[id] = item;
      marketArrangeSlot = null;
      return products[item].name + ' moved to slot ' + (id + 1) + '.';
    }
    case 'feature-stall': {
      const market = currentWeekend();
      const featured = market?.items[marketArrangeSlot];
      if (market?.stage !== 'setup' || !Number.isInteger(featured)) return '';
      market.front = market.front === featured ? null : featured;
      return market.front === null ? 'Front display cleared.' : products[featured].name + ' featured at the front.';
    }
    case 'open-stall': {
      const market = currentWeekend();
      if (market?.stage !== 'setup' || !stallStock(market).length) return '';
      marketArrangeSlot = null;
      stallDecorTool = null;
      stallDecorSource = null;
      stallUndo.length = 0;
      previewStallSetup = false;
      market.stage = 'open';
      market.photo = stallPhoto(market);
      market.request = nextMarketRequest(market);
      return 'Stall open.';
    }
    case 'sell-stall':
    case 'pass-stall':
    case 'hold-stall':
    case 'sell-stall-bundle':
      return serveWeekend(currentWeekend(), action);
    case 'recommend-stall': {
      const market = currentWeekend();
      if (market?.stage !== 'open' || marketArrival !== market.request || !stallAlternatives(market).includes(id)) return '';
      const request = market.request;
      request.original ??= request.id;
      request.id = id;
      request.price = marketShelfPrice(id);
      request.dayOld = marketFreshness(id);
      request.substituted = request.id !== request.original;
      return neighbors[request.shopper].name + ' will take ' + products[id].name.toLowerCase() + ' instead.';
    }
    case 'sample-stall': {
      const market = currentWeekend();
      const request = market?.request;
      if (market?.stage !== 'open' || marketArrival !== request || !request || request.sampled !== undefined || !takeStallItem(market, request.id)) return '';
      request.sampled = request.id;
      state.shopperTastes[request.shopper] = {id: request.id, day: state.day, market: true};
      market.cost += consumeUnitCost(request.id, request.dayOld);
      request.dayOld = marketFreshness(request.id);
      request.price = marketShelfPrice(request.id);
      return ['Shared a sample of ' + products[request.id].name.toLowerCase() + '.',
        advanceMarketActivity(market, 'taste'), startFollowup(request.shopper, request.id)].filter(Boolean).join(' ');
    }
    case 'close-stall': {
      const market = currentWeekend();
      if (!market || market.stage === 'done') return '';
      const keepsake = finishWeekend(market);
      return ['Stall packed up. Remaining stock is back in the stockroom.', keepsake].filter(Boolean).join(' ');
    }
    case 'set-bundle': {
      if (state.phase === 'open' || !bundleDraft) return '';
      const items = bundleDraft.items.filter(id => id !== null);
      const name = bundleDraft.name.trim();
      const price = parseCardTotal(bundleDraft.price);
      if (items.length < 2 || items.length > 3 || new Set(items).size !== items.length || !items.every(id => productAvailable(id))) {
        bundleFeedback = 'Choose two or three different groceries you can display.';
        return '';
      }
      if (!name || name.length > 28) {
        bundleFeedback = 'Enter a bundle name of up to 28 characters.';
        return '';
      }
      if (!Number.isSafeInteger(price) || price < 1 || price >= items.reduce((sum, id) => sum + priceForOpening(id), 0)) {
        bundleFeedback = 'Enter a positive price below the combined shelf prices.';
        return '';
      }
      state.bundleOffer = {name, items, price};
      bundleDraft = bundleDraftFromOffer();
      bundleFeedback = 'Bundle saved.';
      return 'Bundle saved.';
    }
    case 'clear-bundle':
      if (state.phase === 'open' || !state.bundleOffer) return '';
      state.bundleOffer = null;
      bundleDraft = bundleDraftFromOffer();
      bundleFeedback = 'Bundle removed.';
      return 'Bundle removed.';
    case 'accept-community': {
      const day = planningDay();
      const request = communityRequest(day);
      if (state.phase === 'open' || communityOrder(day) || preorderFor(day)?.shopper === request.shopper) return '';
      state.communityOrders.push({day, shopper: request.shopper, items: [...request.items], outcome: 'pending'});
      return request.name + ' accepted.';
    }
    case 'community-swap': {
      const day = planningDay();
      if (!canEditCommunity(day)) return '';
      const {items, swaps} = communityRequest(day);
      const order = communityOrder(day);
      const original = items[id];
      const alternative = swaps[original];
      if (alternative === undefined) return '';
      const next = order.items[id] === original ? alternative : original;
      if (next !== original && !productAvailable(next) && next !== seasonalProduct(day)) return '';
      order.items[id] = next;
      return products[next].name + ' added to the community order.';
    }
    case 'set-feature': {
      const index = Math.floor(id / featureThemes.length);
      const theme = id % featureThemes.length;
      return setDisplayTheme(index, theme) ? featureThemes[theme].name + ' selected.' : '';
    }
    case 'save-display-preset': {
      const fixture = state.fixtures[id];
      if (state.phase === 'open' || fixture?.kind !== 'table' || fixture.spot === null || !fixture.items.length) return '';
      const theme = featuresFor(planningDay()).find(feature => feature.fixture === id)?.theme ?? null;
      state.displayPresets[id] = {items: [...fixture.items], theme};
      return 'Saved the preset for ' + fixtureName(id) + '.';
    }
    case 'load-display-preset': {
      const fixture = state.fixtures[id];
      const preset = state.displayPresets[id];
      if (!canFillFromStockroom() || fixture?.kind !== 'table' || fixture.spot === null || !preset) return '';
      const items = displayPresetStock(id);
      if (!items.length) return '';
      for (const product of fixture.items) state.delivery[product]++;
      for (const product of items) state.delivery[product]--;
      fixture.items = items;
      fixture.targets = countItems(preset.items);
      const themeLoaded = preset.theme !== null && setDisplayTheme(id, preset.theme);
      const stock = `Loaded ${items.length} of ${preset.items.length} preset groceries on ${fixtureName(id)}.`;
      if (preset.theme === null) return stock;
      return stock + (themeLoaded ? ' Restored ' + featureThemes[preset.theme].name + '.' : ' The saved theme is unavailable for this display today.');
    }
    case 'clear-feature': {
      const day = planningDay();
      if (state.phase === 'open' || !featuresFor(day).some(feature => feature.fixture === id)) return '';
      state.features = state.features.filter(feature => feature.day !== day || feature.fixture !== id);
      return 'Featured display cleared.';
    }
    case 'hire': {
      const role = Object.keys(staffRoles)[Math.floor(id / 3)];
      const level = id % 3 + 1;
      if (!canHire(role, level)) return '';
      state.wallet -= staffRoles[role].fees[level - 1];
      state.staff.push({ role, level });
      return `Hired a Level ${level} ${role}.`;
    }
    case 'toggle-cashier':
      if (!staffCount('cashier')) return '';
      state.autoCashier = !state.autoCashier;
      cancelCashierCheckout();
      return state.autoCashier ? 'Automatic checkout enabled.' : 'Automatic checkout paused.';
    case 'carry': {
      if (!addStockJob(selectedFixture, id, 'player')) return '';
      return `${products[id].name} queued for ${fixtureName(selectedFixture)}.`;
    }
    case 'layout-spot': {
      if (!layoutAvailable() || layoutTool !== 'fixtures' || movingFixture === null ||
          !Number.isInteger(id) || id < 0 || id >= maximumFixtureSpots) return '';
      const index = movingFixture;
      const fixture = state.fixtures[index];
      const previous = fixture.spot;
      if (previous === id) return '';
      const occupied = state.fixtures.findIndex(item => item.spot === id);
      if (previous === null && occupied >= 0) return '';
      if (id >= sectionCount() * fixturesPerSection && (previous !== null || id !== freeFixtureSpot())) return '';
      if (occupied >= 0) state.fixtures[occupied].spot = previous;
      fixture.spot = id;
      openAisleFor(id);
      const name = fixtureName(index);
      movingFixture = null;
      if (previous === null) return name + ' placed in Aisle ' + (fixtureSection(index) + 1) + '.';
      return occupied >= 0 ? name + ' swapped with ' + fixtureName(occupied) + '.'
        : name + ' moved to Aisle ' + (fixtureSection(index) + 1) + '.';
    }
    case 'layout-store': {
      if (!layoutAvailable() || layoutTool !== 'fixtures' || movingFixture === null) return '';
      const fixture = state.fixtures[movingFixture];
      if (fixture.spot === null) return '';
      const name = fixtureName(movingFixture);
      const stocked = fixture.items.length > 0;
      for (const product of fixture.items) state.delivery[product]++;
      fixture.items = [];
      fixture.spot = null;
      movingFixture = null;
      return name + ' stored.' + (stocked ? ' Its stock went back to the stockroom.' : '');
    }
    case 'layout-decor': {
      if (!layoutAvailable() || !floorDecorationAvailable(layoutTool)) return '';
      const socket = decorationSpots().find(spot => spot.id === id);
      if (!socket) return '';
      return placeDecoration(state.floorDecor, id, layoutTool, 'Aisle ' + (socket.section + 1));
    }
    case 'upgrade': {
      const upgrade = upgrades[id];
      if (!canUpgrade(upgrade)) return '';
      state.wallet -= upgrade.price;
      if (upgrade.finish) {
        state.ownedFloors.push(upgrade.finish);
        state.floorFinish = upgrade.finish;
      } else if (upgrade.kind) {
        const spot = freeFixtureSpot();
        state.fixtures.push({ kind: upgrade.kind, items: [], targets: {}, spot });
        openAisleFor(spot);
      } else if (upgrade.category) {
        state.categories.push(upgrade.category);
        state.latestCategory = upgrade.category;
      } else if (upgrade.supplier !== undefined) {
        state.supplierAccess.push(upgrade.supplier);
      } else state[upgrade.key] = true;
      return upgrade.name + ' installed.';
    }
    case 'floor-select': {
      const finish = floorFinishes[id];
      if (!finish || !state.ownedFloors.includes(finish.key) || state.floorFinish === finish.key) return '';
      state.floorFinish = finish.key;
      return finish.name + ' installed.';
    }
    case 'next':
      if (state.phase !== 'close' || state.stockJobs.length || ['setup', 'open'].includes(currentWeekend()?.stage)) return '';
      ageBakedStock();
      archiveWeeklyQuest(state.day + 1);
      state.day++;
      if (state.eveningSpecial?.day < state.day) state.eveningSpecial = null;
      state.eveningPrices = [];
      state.phase = 'prep';
      for (const product of [...state.playerStock]) returnBasketItem(product);
      storeUnreleasedDisplays();
      state.shiftElapsed = 0;
      state.unpacked = false;
      state.served = 0;
      state.lastShopBuyer = null;
      state.earnings = 0;
      state.orders = null;
      state.shopSuggestions = {};
      state.bundleOrders = [];
      state.bakeryPromos = [];
      state.dayOldOrders = [];
      state.bakeryPromoSales = {};
      state.bundlesSold = 0;
      state.visitors = null;
      state.preorders = state.preorders.filter(order => order.day >= state.day);
      state.communityOrders = state.communityOrders.filter(order => order.day >= state.day);
      state.features = state.features.filter(feature => feature.day >= state.day);
      state.retailPrices = null;
      state.marketOpeningPrices = null;
      state.demand = state.nextDemand ?? [];
      state.unmet = state.nextUnmet ?? [];
      state.supplierPurchases = [];
      state.missed = 0;
      state.picked = [];
      state.pickupSales = [];
      state.shopliftAttempt = null;
      state.shopliftLoss = 0;
      state.productSales = [];
      state.priceChecks = [];
      state.pricePasses = [];
      state.priceWalkouts = 0;
      state.missedSales = {};
      return `Day ${state.day} begins.`;
    default:
      return '';
  }
}

function saveGame() {
  try {
    if (localStorage.getItem(saveKey) !== (lastSaveSource ?? null)) return 'changed';
    const savedAt = Date.now();
    const waitingAtSave = state.phase === 'open' ? registerQueue().length : 0;
    const snapshot = JSON.stringify({...state, savedAt, waitingAtSave});
    localStorage.setItem(saveKey, snapshot);
    lastSaveSource = snapshot;
    Object.assign(state, {savedAt, waitingAtSave});
    return 'saved';
  } catch {
    return 'blocked';
  }
}

function showSaveFeedback(message) {
  const feedback = document.querySelector('#save-slot-feedback');
  feedback.textContent = message;
  feedback.hidden = false;
}

function downloadSave(data) {
  const file = new Blob([JSON.stringify({format: 'corner-market-save', version: 1, save: data})], {type: 'application/json'});
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'corner-market-day-' + data.day + '.json';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function decodeSaveBackup(json) {
  const backup = JSON.parse(json, (key, value) => {
    if (['__proto__', 'constructor', 'prototype'].includes(key) || /[<>"]/.test(key)) throw new Error('Invalid save key.');
    if (typeof value === 'string' && !['storeName', 'name'].includes(key) && /[<>"]/.test(value)) {
      throw new Error('Invalid save text.');
    }
    return value;
  });
  const data = backup?.save;
  const isProduct = id => Number.isInteger(id) && Boolean(products[id]);
  const isNeighbor = id => Number.isInteger(id) && Boolean(neighbors[id]);
  const isCount = count => Number.isSafeInteger(count) && count >= 0;
  const legacy = !Array.isArray(data?.fixtures);
  if (backup?.format !== 'corner-market-save' || backup.version !== 1 || !data ||
      !Number.isSafeInteger(data.day) || data.day < 1 || !Number.isSafeInteger(data.wallet) ||
      !['prep', 'open', 'close'].includes(data.phase) ||
      !Array.isArray(data.delivery) || !data.delivery.every(isCount) ||
      (legacy ? !Array.isArray(data.stock) || !data.stock.every(isCount)
        : !data.fixtures.every(fixture => fixture && Object.hasOwn(fixtureTypes, fixture.kind) &&
          Array.isArray(fixture.items) && fixture.items.every(isProduct) && (fixture.spot == null || isCount(fixture.spot)))) ||
      !Array.isArray(data.recipes)) throw new Error('Invalid Corner Market backup.');
  for (const [key, fallback] of Object.entries(firstShift)) {
    if (!Object.hasOwn(data, key) || fallback === null) continue;
    const value = data[key];
    if (Array.isArray(fallback) ? !Array.isArray(value) : typeof fallback !== typeof value || value === null) {
      throw new Error('Invalid save settings.');
    }
  }
  if (data.visitors != null && (!Array.isArray(data.visitors) || !data.visitors.every(isNeighbor))) throw new Error('Invalid visitors.');
  if (data.orders != null && (!Array.isArray(data.orders) ||
      !data.orders.every(order => order === null || (Array.isArray(order) && order.every(isProduct))))) throw new Error('Invalid orders.');
  if (!legacy && data.phase === 'open' && !Array.isArray(data.orders)) throw new Error('Incomplete shift.');
  if (data.storeName != null && (typeof data.storeName !== 'string' || data.storeName.length > 28)) throw new Error('Invalid shop name.');
  if (data.eveningSpecial != null && (!isCount(data.eveningSpecial.day) || !isProduct(data.eveningSpecial.id))) {
    throw new Error('Invalid evening special.');
  }
  if (data.eveningPrices?.some(offer => offer !== null && (!isProduct(offer.id) || !isCount(offer.price)))) {
    throw new Error('Invalid evening prices.');
  }
  if (data.celebrations && Object.entries(data.celebrations).some(([name, day]) => !Object.hasOwn(neighborCelebrations, name) || !isCount(day))) {
    throw new Error('Invalid neighbor celebrations.');
  }
  if (data.supplierOrderHistory?.some(order => !order || !isCount(order.day) || !Array.isArray(order.lines) ||
      order.lines.some(line => !line || !isProduct(line.id) || !Number.isInteger(line.supplier) || !suppliers[line.supplier] ||
        !isCount(line.quantity) || line.quantity === 0))) throw new Error('Invalid supplier order history.');
  for (const memory of data.scrapbook ?? []) {
    if (!memory || !isCount(memory.day)) throw new Error('Invalid scrapbook entry.');
    if (memory.kind === 'week' && ((memory.seller !== null && (!memory.seller || !isProduct(memory.seller.id) || !isCount(memory.seller.units))) ||
        (memory.visitor !== null && !isNeighbor(memory.visitor)) || !isCount(memory.highlightDay))) throw new Error('Invalid weekly postcard.');
    if (memory.kind === 'photo') {
      const {scene} = memory;
      if (!scene || !scene.placements || !Object.hasOwn(weatherTypes, memory.weather) || !['wide', 'close'].includes(memory.frame) ||
          !['storefront', 'market'].includes(memory.source) ||
          (memory.source === 'market' && (!Number.isInteger(memory.venue) || !weekendVenues[memory.venue] ||
            !Array.isArray(scene.items) || !scene.items.every(id => id === null || isProduct(id)))) ||
          (memory.source === 'storefront' && (!['morning', 'midday', 'afternoon', 'evening', 'night'].includes(scene.light) ||
            !Object.hasOwn(weatherTypes, scene.weather) || typeof scene.name !== 'string' ||
            (scene.display && (!Array.isArray(scene.display.groceries) || !scene.display.groceries.every(isProduct)))))) {
        throw new Error('Invalid scrapbook photo.');
      }
    }
  }
  return data;
}

function bindSaveManager() {
  const manager = document.querySelector('#save-manager');
  startScreen.addEventListener('click', event => {
    const button = event.target.closest('button[data-save-action]');
    if (!button) return;
    const slot = Number(button.dataset.slot);
    if (![1, 2, 3].includes(slot)) return;
    const key = slotSaveKey(slot);
    const original = readSave(key);
    if (button.dataset.saveAction === 'export' && original.status === 'saved') {
      downloadSave(original.data);
      return;
    }
    const importing = button.dataset.saveAction === 'import';
    if (importing ? original.status !== 'empty' : !['saved', 'invalid'].includes(original.status)) return;
    manager.innerHTML = `<h2 id="save-manager-title">${importing ? 'Import into' : 'Delete'} slot ${slot}?</h2>
      <form id="save-manager-form">
        ${importing ? '<label>Corner Market backup <input name="backup" type="file" accept=".json,application/json" required></label>'
          : '<p class="intro">This permanently clears the save and opens the slot for a new shop.</p>'}
        <p class="intro" role="status" hidden></p>
        <div class="actions"><button type="button" class="secondary" data-cancel-save ${importing ? '' : 'autofocus'}>Cancel</button>
          <button class="primary" type="submit">${importing ? 'Import save' : 'Delete save'}</button></div>
      </form>`;
    const form = manager.querySelector('form');
    form.querySelector('[data-cancel-save]').addEventListener('click', () => manager.close());
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const status = form.querySelector('[role="status"]');
      const submit = form.querySelector('[type="submit"]');
      submit.disabled = true;
      let imported;
      try {
        if (importing) {
          const file = form.elements.backup.files[0];
          if (!file || file.size > 5_000_000) throw new Error('Choose a Corner Market backup under 5 MB.');
          try { imported = decodeSaveBackup(await file.text()); }
          catch { throw new Error('This file isn’t a valid Corner Market backup.'); }
        }
        if (!manager.open || !form.isConnected) return;
        if (localStorage.getItem(key) !== original.raw) throw new Error('This slot changed in another tab. Reopen the save controls to try again.');
        if (importing) localStorage.setItem(key, JSON.stringify(imported));
        else localStorage.removeItem(key);
        manager.close();
        renderStartScreen();
        showSaveFeedback(importing ? 'Backup imported into slot ' + slot + '.' : 'Slot ' + slot + ' is now empty.');
        document.querySelector(`a.save-slot[href="?slot=${slot}"]`)?.focus();
      } catch (error) {
        status.textContent = error instanceof Error && error.name === 'Error' ? error.message : 'The browser couldn’t update this slot.';
        status.hidden = false;
      } finally { submit.disabled = false; }
    });
    manager.showModal();
  });
}

function saveFromMenu(returnToTitle) {
  const result = saveGame();
  if (result === 'saved' && returnToTitle) {
    location.assign('./index.html');
    return;
  }
  const feedback = dialogContent.querySelector('#save-feedback');
  feedback.hidden = false;
  feedback.textContent = {
    saved: 'Shop saved.',
    changed: 'This save was updated in another tab. Your other save is still intact.',
    blocked: 'The browser couldn’t save. Your shop is still open in this tab.',
  }[result];
}

function updateGame(action, id) {
  const previousServed = state.served;
  const previousEarnings = state.earnings;
  const market = stallPlacementActions.has(action) ? currentWeekend() : null;
  const beforePlacement = market?.stage === 'setup' ? stallLayoutSnapshot(market) : null;
  const message = handleAction(action, id);
  if (!message) return false;
  if (state.day === 1 && state.phase === 'prep' && action === 'stock') state.tutorialStocked = true;
  if (beforePlacement) {
    stallUndo.push(beforePlacement);
    if (stallUndo.length > 12) stallUndo.shift();
  }
  const paid = ['cash', 'card'].includes(action) && state.served > previousServed;
  saveGame();
  if (previousServed < state.served || ['upgrade', 'catch-shopper'].includes(action)) statusMessage = message;
  if (['buy', 'buy-seasonal', 'cart-add', 'cart-remove', 'cart-confirm', 'cart-repeat', 'upgrade', 'floor-select', 'hire', 'toggle-cashier', 'restock-buy', 'restock-place', 'restock-fill', 'save-display-preset', 'load-display-preset'].includes(action)) shopMessage = message;
  if (action === 'draft-restock') {
    shopMessage = message;
    dialogTrail.push('restock');
    dialogView = 'supplier-cart';
  }
  if (dialogView === 'market') marketFeedback = message;
  if (['layout-spot', 'layout-store', 'layout-decor'].includes(action)) layoutFeedback = message;
  if (action === 'set-price' || action === 'market-price') {
    priceError = '';
    shopMessage = message;
    dialogView = 'prices';
  }
  if (action === 'basket-stock') statusMessage = message;
  if (action === 'toggle-register-lamp') statusMessage = message;
  if (action === 'carry' || action === 'save-store-sign') {
    statusMessage = message;
    dialogView = '';
    dialog.close();
  }
  if (action === 'next') {
    clearTimeout(printTimer);
    printedReceipt.hidden = true;
    checkoutApproach = null;
    statusMessage = '';
    currentAisle = 0;
    layoutTool = movingFixture = null;
    layoutFeedback = '';
    moveFeedback = '';
    queuedWalk = null;
    walkTarget = null;
  }
  if (paid || (previousServed < state.served && state.phase === 'open') || action === 'next') {
    dialogView = '';
    dialog.close();
  }
  render();
  if (action === 'next') {
    showCatalogUnlock();
    showTutorialPopup();
  }
  if (paid) showPaymentStamp(action, state.earnings - previousEarnings);
  if (action === 'bag' && !paymentFeedback) dialogContent.querySelector('.paper-bag')?.classList.add('bag-rustled');
  if (dialogView === 'staff' && ['hire', 'toggle-cashier'].includes(action)) renderDialog();
  announcement.textContent = message;
  return true;
}

function showPaymentStamp(action, amount) {
  clearTimeout(paymentStampTimer);
  paymentStamp.hidden = false;
  paymentStamp.textContent = (action === 'card' ? 'Card approved' : 'Cash paid') + ' · ' + money(amount);
  shopAudio.play('payment');
  shopAudio.haptic?.('payment');
  paymentStampTimer = setTimeout(() => { paymentStamp.hidden = true; }, 1550);
}


function showView(view, trigger, returning = false) {
  if (!shopFeatureAvailable(view)) return;
  if (dialogView === 'market' && view !== 'market') pauseMarketArrival();
  if (dialogView === 'photo' && view !== 'photo') photoDraft = null;
  if (dialogView === 'shopper-chat' && view !== 'shopper-chat') shopperConversation = null;
  if (checkoutApproach && view !== 'till') {
    checkoutApproach = null;
    if (queuedWalk?.area === 'till') queuedWalk = walkTarget = null;
    renderWalkTarget();
    renderRegister();
  }
  if (!dialog.open) {
    dialogTrigger = trigger;
    dialogTrail.length = 0;
    if (view === 'quests') dialogPanels.quests = 'week';
  } else if (!returning && dialogView && view !== dialogView) {
    const previous = dialogTrail.lastIndexOf(view);
    if (previous >= 0) dialogTrail.length = previous;
    else if (!['till', 'checkout', 'terminal', 'catalog-unlock'].includes(dialogView)) dialogTrail.push(dialogView);
  }
  dialogView = view;
  const guidedVisit = state.day === 2 && ['restock', 'farmer', 'shopper-chat'].includes(view) || state.day === 3 && view === 'board';
  if (state.guidedStart && !state.guideHidden && guidedVisit && !state.tutorialVisits[view]) {
    state.tutorialVisits[view] = true;
    renderShopGuide();
    saveGame();
  }
  paymentFeedback = '';
  shopMessage = '';
  if (view === 'till' && state.phase === 'open') {
    cancelCashierCheckout();
  }
  if (view === 'terminal') cardEntry = '';
  if (view === 'market' && !dialog.open) marketFeedback = '';
  if (view === 'bundles') {
    bundleDraft = bundleDraftFromOffer();
    bundleFeedback = '';
  }
  renderDialog();
  dialog.scrollTop = 0;
  if (!dialog.open) {
    dialog.show();
    gameSurface.inert = true;
    gameScrim.hidden = false;
  }
  const selector = view === 'store-sign' ? '#store-name-field' : view === 'terminal' ? '#card-total' : view === 'price-editor' ? '#price-total'
    : ['farmer', 'appearance'].includes(view) ? '[aria-pressed="true"]' : 'button:not(:disabled):not([hidden])';
  dialogContent.querySelector(selector)?.focus();
}

document.addEventListener('pointerdown', shopAudio.unlock, true);
document.addEventListener('click', shopAudio.unlock, true);
mapViewport.addEventListener('scroll', renderAisleMap, {passive: true});
mapViewport.addEventListener('pointerdown', event => {
  if (!event.isPrimary) return;
  floorPress = {x: event.clientX, y: event.clientY, scroll: mapViewport.scrollLeft};
});
mapViewport.addEventListener('click', event => {
  const press = floorPress;
  floorPress = null;
  if (event.target.closest('button, .map-shelf') || layoutTool || dialog.open || overview.hidden) return;
  if (press && (Math.hypot(event.clientX - press.x, event.clientY - press.y) > 9 ||
      Math.abs(mapViewport.scrollLeft - press.scroll) > 4)) return;
  const bounds = mapWorld.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width * worldWidth();
  const y = (event.clientY - bounds.top) / bounds.height * 100;
  if (!(x >= 6 && x <= worldWidth() - 6 && y >= 11 && y <= 90)) return;
  queuePlayerWalk({name: 'the floor tile', area: 'floor', point: [x, y]});
});
gameScrim.addEventListener('click', () => dialog.close());

function selectLayoutTool(tool) {
  layoutTool = tool;
  movingFixture = null;
  layoutFeedback = '';
  if (tool) {
    checkoutApproach = null;
    moveFeedback = '';
    queuedWalk = null;
    walkTarget = null;
  }
  render();
}

function focusMapFixture(index) {
  mapShelves.querySelector(`[data-action="layout-fixture"][data-id="${index}"]`)?.focus({ preventScroll: true });
}

layout.addEventListener('click', event => {
  if (atTitle) return;
  const button = event.target.closest('button[data-action]');
  if (!button || button.disabled || button.hidden) return;
  const { action, id } = button.dataset;
  if (action === 'window-view') {
    if (!layoutTool) showView(action, button);
    return;
  }
  if (action === 'tutorial-note') {
    if (state.guidedStart && !state.guideHidden && guidedHints[state.day - 1]) showView(action, button);
    return;
  }
  if (action === 'shopper-chat') {
    const shopper = activeShoppers.get(Number(id));
    if (state.phase !== 'open' || layoutTool || !shopper || shopper.departed || shopliftAt(shopper.index, 'leaving')) return;
    shopperConversation = {index: shopper.neighborIndex, position: shopper.index, topic: null};
    showView(action, button);
    return;
  }
  if (['chat-hello', 'chat-groceries', 'chat-point'].includes(action)) {
    if (dialogView !== 'shopper-chat' || !shopperConversation) return;
    shopperConversation.topic = action === 'chat-hello' ? 'hello' : action === 'chat-groceries' ? 'groceries' : null;
    shopperConversation.reply = action === 'chat-point' ? 'Thanks! I’ll look on ' + fixtureName(Number(id)) +
      ' in Aisle ' + (fixtureSection(Number(id)) + 1) + '.' : '';
    renderDialog();
    dialogContent.querySelector(`[data-action="${action}"]`)?.focus({preventScroll: true});
    return;
  }
  if (action === 'dialog-back') {
    const previous = dialogTrail.pop();
    if (previous) showView(previous, button, true);
    return;
  }
  if (action === 'panel-tab') {
    const {scope} = button.dataset;
    if (scope !== dialogView && !(dialogView === 'market' && scope.startsWith('market-'))) return;
    dialogPanels[scope] = id;
    renderDialog();
    dialogContent.querySelector('.panel-nav [aria-pressed="true"]')?.focus({preventScroll: true});
    return;
  }
  if (action === 'talk-stall') {
    const market = currentWeekend();
    if (dialogView !== 'market' || market?.stage !== 'open' || marketArrival !== market.request) return;
    marketTalkOpen = !marketTalkOpen;
    renderDialog();
    dialogContent.querySelector('[data-action="talk-stall"]')?.focus({preventScroll: true});
    return;
  }
  if (action === 'show-stall-preview') {
    if (dialogView !== 'market' || currentWeekend()?.stage !== 'setup') return;
    previewStallSetup = !previewStallSetup;
    renderDialog();
    dialogContent.querySelector('[data-action="show-stall-preview"]')?.focus({preventScroll: true});
    return;
  }
  if (action === 'stall-slot') {
    const market = currentWeekend();
    const slot = Number(id);
    if (dialogView !== 'market' || market?.stage !== 'setup' || !Number.isInteger(slot) || slot < 0 || slot >= stallCapacity()) return;
    if (Number.isInteger(market.items[marketArrangeSlot]) && marketArrangeSlot !== slot) updateGame('swap-stall', slot);
    else {
      marketArrangeSlot = marketArrangeSlot === slot ? null : slot;
      renderDialog();
    }
    dialogContent.querySelector(`[data-action="stall-slot"][data-id="${slot}"]`)?.focus({preventScroll: true});
    return;
  }
  if (action === 'stall-decor-place') {
    const market = currentWeekend();
    const spot = Number(id);
    if (dialogView !== 'market' || market?.stage !== 'setup' || !stallDecor.spots[spot]) return;
    if (stallDecorTool || (stallDecorSource !== null && stallDecorSource !== spot)) updateGame(action, spot);
    else {
      stallDecorSource = stallDecorSource === spot ? null : state.marketDecor[market.venue]?.[spot] ? spot : null;
      renderDialog();
    }
    dialogContent.querySelector(`[data-action="stall-decor-place"][data-id="${spot}"]`)?.focus({preventScroll: true});
    return;
  }
  if (action === 'save-now' || action === 'save-title') {
    if (dialogView === 'menu') saveFromMenu(action === 'save-title');
    return;
  }
  if (action === 'save-export') {
    if (dialogView === 'menu') downloadSave(state);
    return;
  }
  if (action === 'open-photo') {
    startPhoto(button);
    return;
  }
  if (action === 'photo-wide' || action === 'photo-close') {
    if (dialogView !== 'photo' || !photoDraft) return;
    photoDraft.memory.frame = action === 'photo-wide' ? 'wide' : 'close';
    renderDialog();
    dialogContent.querySelector(`[data-action="${action}"]`)?.focus({preventScroll: true});
    return;
  }
  if (action === 'evening-special') {
    showView(action, button);
    return;
  }
  if (action === 'scan') {
    if ((ignoreScanClick !== button || event.detail === 0) && !scanAnimation && !scanGesture) {
      void finishScan(scannerGeometry(button));
    }
    return;
  }
  if (action === 'terminal-key') {
    if (dialogView === 'terminal') pressTerminalKey(id);
    return;
  }
  if (action === 'find-player') {
    centerOnPlayer();
    return;
  }
  if (action.startsWith('alert-')) {
    const alert = activeShiftAlerts().find(item => item.action === action && String(item.id) === String(id));
    if (!alert) return;
    if (action === 'alert-register') {
      centerCamera([85, 42], till);
      markAlertTarget(till);
    } else if (action === 'alert-shopper') {
      const shopper = activeShoppers.get(Number(id));
      centerCamera(shopper.point, shopper.sprite);
      markAlertTarget(shopper.sprite);
    } else {
      const fixture = mapShelves.querySelector(`[data-action="fixture"][data-id="${id}"]`);
      centerCamera(fixtureLocation(Number(id)), fixture);
      if (fixture) markAlertTarget(fixture);
    }
    return;
  }
  if (action === 'edit-layout') {
    if (!layoutAvailable()) return;
    if (dialog.open) {
      dialogTrigger = editLayout;
      dialog.close();
    }
    selectLayoutTool(layoutTool ? null : 'fixtures');
    if (layoutTool) overview.focus({ preventScroll: true });
    else editLayout.focus({ preventScroll: true });
    return;
  }
  if (action === 'layout-tool') {
    if (layoutTool && layoutAvailable() && (id === 'fixtures' || floorDecorationAvailable(id))) {
      selectLayoutTool(id);
      layoutTools.querySelector(`[data-action="layout-tool"][data-id="${id}"]`)?.focus({ preventScroll: true });
    }
    return;
  }
  if (['storefront-tool', 'storefront-decorate', 'stall-decor-tool', 'stall-decor-move'].includes(action)) {
    const toggle = action.endsWith('-decorate');
    if (action.startsWith('storefront-')) {
      if (dialogView !== 'storefront' || state.phase === 'open') return;
      if (toggle) storefrontDecorTool = storefrontDecorTool ? null : storefrontDecor.items[0];
      else if (storefrontDecorTool && storefrontDecorationAvailable(id)) storefrontDecorTool = id;
      else return;
    } else {
      if (dialogView !== 'market' || currentWeekend()?.stage !== 'setup') return;
      if (action === 'stall-decor-move') stallDecorTool = null;
      else if (stallDecor.items.includes(id)) stallDecorTool = id;
      else return;
      stallDecorSource = null;
    }
    renderDialog();
    const selector = `[data-action="${action}"]` + (toggle ? '' : '[aria-pressed="true"]');
    dialogContent.querySelector(selector)?.focus({ preventScroll: true });
    return;
  }
  if (action === 'layout-fixture') {
    const index = Number(id);
    if (layoutTool !== 'fixtures' || !layoutAvailable() || !state.fixtures[index] || state.fixtures[index].spot === null) return;
    const selected = movingFixture;
    if (selected !== null && selected !== index) {
      if (updateGame('layout-spot', state.fixtures[index].spot)) focusMapFixture(selected);
    } else {
      movingFixture = selected === index ? null : index;
      layoutFeedback = '';
      renderOverviewShelves();
      renderLayoutControls();
      renderRegister();
      focusMapFixture(index);
    }
    return;
  }
  if (action === 'layout-spot') {
    const selected = movingFixture;
    if (updateGame(action, Number(id))) focusMapFixture(selected);
    return;
  }
  if (action === 'layout-decor') {
    if (updateGame(action, Number(id))) floorDecor.querySelector(`[data-id="${id}"]`)?.focus({ preventScroll: true });
    return;
  }
  if (action === 'layout-store') {
    if (updateGame(action)) storedFixturesButton.focus({ preventScroll: true });
    return;
  }
  if (action === 'fixture-storage') {
    if (layoutTool === 'fixtures' && layoutAvailable()) showView(action, button);
    return;
  }
  if (action === 'layout-restore') {
    const index = Number(id);
    if (layoutTool !== 'fixtures' || !layoutAvailable() || state.fixtures[index]?.spot !== null || fixtureCount() >= maximumFixtureSpots) return;
    if (dialog.open) dialog.close();
    movingFixture = index;
    layoutFeedback = '';
    const spot = freeFixtureSpot();
    if (spot >= sectionCount() * fixturesPerSection) {
      if (updateGame('layout-spot', spot)) {
        mapViewport.scrollTo({ left: fixtureSection(index) * mapViewport.clientWidth * wingWidth / 100, behavior: 'instant' });
        focusMapFixture(index);
      }
    } else {
      render();
      overview.focus({ preventScroll: true });
    }
    return;
  }
  if (action === 'mute-sound' || action === 'toggle-haptics') {
    if (action === 'mute-sound') shopAudio.toggleMute();
    else shopAudio.toggleHaptics?.();
    renderDialog();
    dialogContent.querySelector(`[data-action="${action}"]`)?.focus();
    return;
  }
  if (action === 'toggle-display') {
    if (dialogView !== 'display' || !['text', 'controls'].includes(id)) return;
    displayPreferences[id] = !displayPreferences[id];
    try {
      localStorage.setItem(displayKey, JSON.stringify(displayPreferences));
    } catch {
      // Display options still apply for this session.
    }
    applyDisplayPreferences();
    renderDialog();
    dialogContent.querySelector(`[data-action="toggle-display"][data-id="${id}"]`)?.focus({preventScroll: true});
    return;
  }
  if (action === 'aisle') {
    currentAisle = Number(id);
    renderShelves();
    aisleControls.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
    return;
  }
  if (action === 'camera-aisle') {
    const section = Number(id);
    if (!Number.isInteger(section) || section < 0 || section >= sectionCount()) return;
    centerCamera([sectionLane(section), 50]);
    renderAisleMap();
    return;
  }
  if (action === 'fixture') {
    selectedFixture = Number(id);
    if (state.playerStock.length && updateGame('basket-stock', selectedFixture)) {
      mapShelves.querySelector(`[data-action="fixture"][data-id="${selectedFixture}"]`)?.focus({preventScroll: true});
      return;
    }
    walkToFixture(selectedFixture);
    showView(action, button);
    return;
  }
  if (action === 'price-editor') {
    priceProduct = Number(id);
    priceDraft = (priceForOpening(priceProduct) / 100).toFixed(2);
    priceError = '';
    showView(action, button);
    return;
  }
  if (action === 'story') {
    const index = Number(id);
    if (!regularProfiles[neighbors[index]?.name]) return;
    storyReader = index;
    showView(action, button);
    return;
  }
  if (action === 'supplier') {
    const supplier = Number(id);
    if (!state.supplierAccess.includes(supplier)) return;
    selectedSupplier = supplier;
    shopMessage = '';
    renderDialog();
    dialogContent.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
    return;
  }
  if (['till', 'board', 'farmer', 'upgrades', 'terminal', 'checkout', 'forecast', 'staff', 'stockroom', 'prices', 'sound', 'departments', 'restock', 'menu', 'journal', 'appearance', 'display', 'features', 'community', 'calendar', 'bundles', 'specialties', 'ledger', 'market', 'planner', 'projects', 'gameplay', 'supplier-cart', 'bakery', 'storefront', 'scrapbook', 'store-sign', 'neighborhood', 'quests'].includes(action)) {
    if (action === 'till') beginCheckout(button);
    else {
      if (action === 'stockroom') visitStockroom(button);
      else showView(action, button);
    }
    return;
  }
  if (!updateGame(action, Number(id))) return;
  if (dialog.open) {
    const active = [...dialogContent.querySelectorAll('button:not(:disabled):not([hidden])')];
    const same = active.find(candidate => candidate.dataset.action === action && candidate.dataset.id === id);
    (same || active[0])?.focus({ preventScroll: true });
  } else if (action === 'open') {
    overview.focus({ preventScroll: true });
  } else if (action === 'unpack') {
    (door.disabled ? shelf.querySelector('button') : door)?.focus({ preventScroll: true });
  }
});

dialog.addEventListener('pointerdown', event => {
  const button = event.target.closest('.scan-item');
  if (!button || !event.isPrimary || event.button !== 0 || scanAnimation || scanGesture) return;
  ignoreScanClick = null;
  scanGesture = {...scannerGeometry(button), pointer: event.pointerId, origin: event.clientX};
  button.setPointerCapture(event.pointerId);
});

dialog.addEventListener('pointermove', event => {
  if (scanGesture?.pointer !== event.pointerId) return;
  const distance = event.clientX - scanGesture.origin;
  scanGesture.dragged ||= Math.abs(distance) > 6;
  const shift = Math.max(0, Math.min(scanGesture.end, distance));
  scanGesture.button.style.setProperty('--scan-shift', shift + 'px');
  scanGesture.belt.classList.toggle('scan-over-reader', shift >= scanGesture.threshold);
});

function releaseScanner(event, cancelled) {
  if (scanGesture?.pointer !== event.pointerId) return;
  const scan = scanGesture;
  scanGesture = null;
  const distance = event.clientX - scan.origin;
  if (cancelled || scan.dragged || Math.abs(distance) > 6) ignoreScanClick = scan.button;
  scan.belt.classList.remove('scan-over-reader');
  if (!cancelled && distance >= scan.threshold && distance > 6) {
    void finishScan(scan);
  } else {
    scan.button.style.setProperty('--scan-shift', '0px');
  }
}

dialog.addEventListener('pointerup', event => releaseScanner(event, false));
dialog.addEventListener('pointercancel', event => releaseScanner(event, true));
dialog.addEventListener('lostpointercapture', event => releaseScanner(event, true));

dialog.addEventListener('change', event => {
  if (dialogView === 'farmer' && ['supplier-category', 'supplier-sort'].includes(event.target.id)) {
    if (event.target.id === 'supplier-category') supplierCategory = event.target.value;
    else supplierSort = event.target.value;
    renderDialog();
    dialogContent.querySelector('#' + event.target.id)?.focus({preventScroll: true});
    return;
  }
  if (dialogView !== 'staff' || event.target.dataset.staffPriority === undefined) return;
  const person = state.staff[Number(event.target.dataset.staffPriority)];
  const priority = staffPriorityOptions().find(([value]) => value === event.target.value);
  if (person?.role !== 'stocker' || !priority) return;
  person.priority = priority[0];
  saveGame();
  renderWorkers();
  announcement.textContent = 'Stocker priority set to ' + priority[1] + '.';
});

dialog.addEventListener('toggle', event => {
  if (event.target.id === 'checkout-receipt' && event.target.isConnected) receiptExpanded = event.target.open;
  if (event.target.dataset?.quoteProduct !== undefined && event.target.isConnected) {
    const id = Number(event.target.dataset.quoteProduct);
    if (event.target.open) openSupplierQuotes.add(id);
    else openSupplierQuotes.delete(id);
  }
}, true);

dialog.addEventListener('input', event => {
  if (event.target.form?.id === 'bundle-entry') {
    bundleDraft = readBundleDraft(event.target.form);
    return;
  }
  const channel = event.target.dataset?.volume;
  if (channel) {
    const value = Number(event.target.value);
    shopAudio.setVolume(channel, value);
    dialogContent.querySelector(`#level-${channel}`).textContent = shopAudio.settings()[channel] + '%';
    return;
  }
  if (event.target.id !== 'price-total') return;
  priceDraft = event.target.value;
  const price = parseCardTotal(priceDraft);
  const margin = dialogContent.querySelector('#price-margin');
  margin.textContent = Number.isFinite(price) ? money(price - nextUnitCost(priceProduct)) : '—';
});

dialog.addEventListener('submit', event => {
  if (event.target.id === 'store-sign-form') {
    event.preventDefault();
    const data = new FormData(event.target);
    updateGame('save-store-sign', {name: data.get('name'), sign: data.get('sign')});
    return;
  }
  if (event.target.id === 'bundle-entry') {
    event.preventDefault();
    bundleDraft = readBundleDraft(event.target);
    if (!updateGame('set-bundle')) renderDialog();
    dialogContent.querySelector('#bundle-price')?.focus();
    return;
  }
  if (event.target.id === 'price-entry') {
    event.preventDefault();
    priceDraft = event.target.elements.total.value;
    if (!updateGame('set-price', parseCardTotal(priceDraft))) {
      renderDialog();
      dialogContent.querySelector('#price-total').focus();
    } else {
      dialogContent.querySelector(`[data-action="price-editor"][data-id="${priceProduct}"]`)?.focus();
    }
    return;
  }
  if (event.target.id !== 'card-entry') return;
  event.preventDefault();
  cardEntry = event.target.elements.total.value;
  updateGame('card', parseCardTotal(cardEntry));
  if (paymentFeedback) {
    const input = dialogContent.querySelector('#card-total');
    input.focus();
    input.select();
  } else if (dialog.open) {
    dialogContent.querySelector('button:not(:disabled)')?.focus();
  }
});

dialog.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    dialog.close();
  }
  if (event.key !== 'Tab') return;
  const stops = [...dialog.querySelectorAll('button:not(:disabled):not([hidden]), input:not(:disabled), select:not(:disabled), summary, a[href]')];
  const first = stops[0];
  const last = stops.at(-1);
  if (event.shiftKey ? document.activeElement === first : document.activeElement === last) {
    event.preventDefault();
    (event.shiftKey ? last : first)?.focus();
  }
});

dialog.addEventListener('close', () => {
  if (dialog.open) return;
  if (dialogView === 'store-sign' && !state.storeName) {
    state.storeName = 'Corner Market';
    saveGame();
  }
  scanGesture = scanAnimation = ignoreScanClick = null;
  photoDraft = null;
  shopperConversation = null;
  dialogTrail.length = 0;
  pauseMarketArrival();
  gameSurface.inert = false;
  gameScrim.hidden = true;
  dialogView = '';
  const target = dialogTrigger?.dataset.action === 'fixture'
    ? (state.phase === 'prep' ? shelf : mapShelves).querySelector(`[data-id="${selectedFixture}"]`)
    : dialogTrigger?.disabled ? crate : dialogTrigger;
  target?.focus({ preventScroll: true });
  renderWorkers();
  renderRegister();
});

applyDisplayPreferences();
startScreen.hidden = !atTitle;
gameSurface.hidden = atTitle;
if (atTitle) {
  bindSaveManager();
  renderStartScreen();
  globalThis.addEventListener?.('pageshow', renderStartScreen);
} else {
  const reconciledStock = storeUnreleasedDisplays();
  const archivedQuest = archiveWeeklyQuest(state.day);
  render();
  setInterval(() => tickShopClock(250), 250);
  if (showcaseProfile || launchSave.status === 'empty' || reconciledStock || archivedQuest) saveGame();
  if (state.guidedStart && state.day === 1 && state.phase === 'prep' && !state.storeName) showView('store-sign', document.querySelector('#store-sign'));
  showCatalogUnlock();
  showTutorialPopup();
}
