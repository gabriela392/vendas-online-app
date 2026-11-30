import { useCallback, useEffect, useState } from 'react';

import { URL_CATEGORY, URL_CATEGORY_ID } from '../../../shared/constants/urls';
import { MethodsEnum } from '../../../shared/enums/methods.enum';
import { useRequests } from '../../../shared/hooks/useRequests';
import { useCategoryReducer } from '../../../store/reducers/categoryReducer/useCategoryReducer';
import type { CategoryType } from '../../../shared/types/CategoryType';

export const useCategory = () => {
  const { categories, categoriesLoaded, setCategories } = useCategoryReducer();
  const currentCategories = categories;
  const [searchTerm, setSearchTerm] = useState('');
  const { request } = useRequests();

  useEffect(() => {
    if (!categoriesLoaded) {
      void request<CategoryType[]>(
        URL_CATEGORY,
        MethodsEnum.GET,
        setCategories,
      );
    }
  }, [categoriesLoaded, request, setCategories]);

  const normalizedSearchTerm = searchTerm.trim().toLocaleLowerCase();
  const categoriesFiltered = currentCategories.filter((category) =>
    category.name.toLocaleLowerCase().includes(normalizedSearchTerm),
  );

  const handleOnChangeSearch = (value: string) => {
    setSearchTerm(value);
  };

  const handleDeleteCategory = useCallback(
    async (categoryId: number) => {
      const deletedCategory = await request<unknown>(
        URL_CATEGORY_ID(`${categoryId}`),
        MethodsEnum.DELETE,
      );

      if (deletedCategory !== undefined) {
        setCategories(
          currentCategories.filter((category) => category.id !== categoryId),
        );
      }
    },
    [currentCategories, request, setCategories],
  );

  return {
    categories: categoriesFiltered,
    handleOnChangeSearch,
    handleDeleteCategory,
  };
};
