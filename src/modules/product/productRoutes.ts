export const ProductRoutesEnum = {
  PRODUCT: '/product',
  PRODUCT_INSERT: '/product/insert',
  PRODUCT_EDIT: '/product/:productId',
} as const;

export type ProductRoutesEnum =
  (typeof ProductRoutesEnum)[keyof typeof ProductRoutesEnum];
