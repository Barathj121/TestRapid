import type { DefaultBodyType, PathParams, ResponseComposition, ResponseFunction, RestContext, RestRequest } from 'msw';

const itemDescription =
  'A flat circle of cooked corn tortilla, warmed to soften it enough to be folded in half, and then filled. Loaded with a blend of cilantro, jalapenos, sharp cheddar cheese, Monterey Jack cheese and Manchego cheese.';

const ingredient = [
  {
    Name: 'Monterey Jack cheese',
    Description: "American semi-hard cheese made from pasteurized cow's...",
    Quantity: '3oz',
    Calories: 70,
  },
  {
    Name: 'Cheddar cheese',
    Description: 'Cultured milk, enzymes (rennet), salt, and annatto.',
    Quantity: '3oz',
    Calories: 80,
  },
  {
    Name: 'Manchego cheese',
    Description: 'Manchego has a firm and compact consistency and a butte...',
    Quantity: '3oz',
    Calories: 60,
  },
  {
    Name: 'Corn Tortillas (3)',
    Description: 'Corn flour, water and salt.',
    Quantity: '',
    Calories: 260,
  },
  {
    Name: 'Cilantro',
    Description: 'Cilantro is also known as coriander, as are its dried seeds.',
    Quantity: '1oz',
    Calories: 3,
  },
  {
    Name: 'Roasted jalapenos',
    Description: 'They have a vegetal flavor with a mild to medium spice le...',
    Quantity: '2oz',
    Calories: 5,
  },
];

const menuItems = [
  {
    id: 1,
    name: '3-Cheese Quesadilla',
    price: '$7.79',
    taxRate: 5,
    description: itemDescription,
    imageSrc: '/assets/images/collection-detail/cheese_quesadilla.jpeg',
    combo: true,
    inStock: true,
    ingredient,
  },
  {
    id: 2,
    name: 'Baja Shrimp Taco',
    price: '$3.79',
    taxRate: 5,
    description: itemDescription,
    imageSrc: '/assets/images/collection-detail/baja_shrimp_taco.jpeg',
    combo: true,
    inStock: true,
    ingredient,
  },
  {
    id: 3,
    name: 'Birria Taco',
    price: '$4.79',
    taxRate: 5,
    description: itemDescription,
    imageSrc: '/assets/images/collection-detail/birria_taco.jpeg',
    combo: true,
    inStock: false,
    ingredient,
  },
  {
    id: 4,
    name: 'California Burrito',
    price: '$10.79',
    taxRate: 8,
    description: itemDescription,
    imageSrc: '/assets/images/collection-detail/california_burrito.jpeg',
    combo: true,
    inStock: false,
    ingredient,
  },
];

/**
 * Handler for Menu Items Data
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getMenuItemsData = (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): ReturnType<ResponseFunction> => res(ctx.status(200), ctx.json(menuItems));

/**
 * Handler for Menu Item Data
 *
 * @param _req The request
 * @param res The response
 * @param ctx The context
 * @returns ReturnType<ResponseFunction>
 */
export const getMenuItemData = (
  _req: RestRequest<PathParams>,
  res: ResponseComposition<DefaultBodyType>,
  ctx: RestContext
): ReturnType<ResponseFunction> => {
  const { id } = _req.params;
  return res(ctx.status(200), ctx.json(menuItems.find((item) => item.id.toString() == id)));
};
