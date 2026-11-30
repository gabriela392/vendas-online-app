import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { URL_CATEGORY, URL_CATEGORY_ID } from '../../../shared/constants/urls';
import { MethodsEnum } from '../../../shared/enums/methods.enum';
import { useRequests } from '../../../shared/hooks/useRequests';
import type { CategoryType } from '../../../shared/types/CategoryType';
import { useCategoryReducer } from '../../../store/reducers/categoryReducer/useCategoryReducer';
import { CategoryRoutesEnum } from '../routes';

export const useInsertCategory = (categoryId?: string) => {
  const [name, setName] = useState('');
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { request } = useRequests();
  const { setCategories } = useCategoryReducer();
  const disabledButton = !name.trim();

  useEffect(() => {
    if (!categoryId) {
      return;
    }

    let active = true;
    const loadCategory = async () => {
      const category = await request<CategoryType>(
        URL_CATEGORY_ID(categoryId),
        MethodsEnum.GET,
      );

      if (active && category) {
        setName(category.name);
      }
    };

    void loadCategory();

    return () => {
      active = false;
    };
  }, [categoryId, request]);

  const saveCategory = async () => {
    const categoryName = name.trim();
    if (!categoryName || loading) {
      return;
    }

    setLoading(true);
    try {
      const savedCategory = categoryId
        ? await request<CategoryType>(
            URL_CATEGORY_ID(categoryId),
            MethodsEnum.PUT,
            undefined,
            { name: categoryName },
          )
        : await request<CategoryType>(
            URL_CATEGORY,
            MethodsEnum.POST,
            undefined,
            { name: categoryName },
          );
      if (!savedCategory) {
        return;
      }

      await request<CategoryType[]>(
        URL_CATEGORY,
        MethodsEnum.GET,
        setCategories,
      );
      navigate(CategoryRoutesEnum.CATEGORY);
    } finally {
      setLoading(false);
    }
  };

  const handleOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  return {
    name,
    disabledButton,
    handleOnChange,
    saveCategory,
    loading,
  };
};
