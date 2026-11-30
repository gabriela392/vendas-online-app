import { useEffect, useState, type ChangeEvent } from 'react';
import { useNavigate } from 'react-router-dom';

import { URL_PRODUCT, URL_PRODUCT_ID } from '../../../shared/constants/urls';
import type { InsertProduct } from '../../../shared/dtos/InsertProduct.dto';
import { MethodsEnum } from '../../../shared/enums/methods.enum';
import {
  connectionAPIPost,
  connectionAPIPut,
} from '../../../shared/functions/connection/connectionAPI';
import { useRequests } from '../../../shared/hooks/useRequests';
import { useAppNotification } from '../../../store/reducers/globalReducer/useGlobalReducer';
import type { ProductType } from '../../../shared/types/ProductType';
import { ProductRoutesEnum } from '../productRoutes';

export const useInsertProduct = (productId?: string) => {
  const navigate = useNavigate();
  const { request } = useRequests();
  const { setNotification } = useAppNotification();
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState<InsertProduct>({
    name: '',
    price: 0,
    image: '',
    weight: 0,
    length: 0,
    height: 0,
    width: 0,
    diameter: 0,
  });

  const disabledButton =
    !product.name ||
    !product.categoryId ||
    !product.image ||
    product.price <= 0;

  useEffect(() => {
    if (!productId) {
      return;
    }

    let active = true;
    const loadProduct = async () => {
      const loadedProduct = await request<ProductType>(
        URL_PRODUCT_ID(productId),
        MethodsEnum.GET,
      );

      if (active && loadedProduct) {
        setProduct({
          name: loadedProduct.name,
          price: loadedProduct.price ?? 0,
          image: loadedProduct.image ?? '',
          weight: loadedProduct.weight,
          length: loadedProduct.length,
          height: loadedProduct.height,
          width: loadedProduct.width,
          diameter: loadedProduct.diameter,
          categoryId: loadedProduct.category?.id,
        });
      }
    };

    void loadProduct();

    return () => {
      active = false;
    };
  }, [productId, request]);

  const onChangeInput = (
    event: ChangeEvent<HTMLInputElement>,
    nameObject: keyof InsertProduct,
    isNumber?: boolean,
  ) => {
    setProduct((currentProduct) => ({
      ...currentProduct,
      [nameObject]: isNumber ? Number(event.target.value) : event.target.value,
    }));
  };

  const handleChangeSelect = (value: string) => {
    setProduct((currentProduct) => ({
      ...currentProduct,
      categoryId: Number(value),
    }));
  };

  const handleInsertProduct = async () => {
    setLoading(true);
    try {
      if (productId) {
        await connectionAPIPut(URL_PRODUCT_ID(productId), product);
      } else {
        await connectionAPIPost(URL_PRODUCT, product);
      }

      setNotification(
        'Sucesso!',
        'success',
        productId
          ? 'Produto atualizado com sucesso!'
          : 'Produto inserido com sucesso!',
      );
      navigate(ProductRoutesEnum.PRODUCT);
    } catch (error) {
      setNotification(
        error instanceof Error ? error.message : 'Erro ao salvar produto',
        'error',
      );
    } finally {
      setLoading(false);
    }
  };

  return {
    product,
    loading,
    disabledButton,
    onChangeInput,
    handleInsertProduct,
    handleChangeSelect,
  };
};
