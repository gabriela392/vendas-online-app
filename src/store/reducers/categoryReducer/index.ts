import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { CategoryType } from '../../../shared/types/CategoryType';

interface CategoryState {
  categories: CategoryType[];
  categoriesLoaded: boolean;
}

const initialState: CategoryState = {
  categories: [],
  categoriesLoaded: false,
};

export const counterSlice = createSlice({
  name: 'categoryReducer',
  initialState,
  reducers: {
    setCategoriesAction: (state, action: PayloadAction<CategoryType[]>) => {
      state.categories = action.payload;
      state.categoriesLoaded = true;
    },
  },
});

export const { setCategoriesAction } = counterSlice.actions;

export default counterSlice.reducer;
