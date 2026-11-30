import { useCallback } from 'react';
import { useDispatch } from 'react-redux';

import type { ProductType } from '../../../shared/types/ProductType';
import { useAppSelector } from '../../hooks';
import { setProductAction, setProductsAction } from '.';

export const useProductReducer = () => {
  const dispatch = useDispatch();
  const { products, product } = useAppSelector((state) => state.productReducer);

  const setProducts = useCallback(
    (currentProducts: ProductType[]) => {
      dispatch(setProductsAction(currentProducts));
    },
    [dispatch],
  );

  const setProduct = useCallback(
    (currentProduct?: ProductType) => {
      dispatch(setProductAction(currentProduct));
    },
    [dispatch],
  );

  return {
    product,
    products,
    setProducts,
    setProduct,
  };
};
