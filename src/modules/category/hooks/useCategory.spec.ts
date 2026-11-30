import { act, renderHook } from '@testing-library/react';

import { URL_CATEGORY_ID } from '../../../shared/constants/urls';
import { MethodsEnum } from '../../../shared/enums/methods.enum';
import { useCategory } from './useCategory';

const mockRequest = jest.fn();
const mockSetCategories = jest.fn();
const mockCategories = [
  { id: 1, name: 'Padaria', amountProducts: 0 },
  { id: 2, name: 'Bebidas', amountProducts: 0 },
];

jest.mock('../../../shared/hooks/useRequests', () => ({
  useRequests: () => ({ request: mockRequest }),
}));

jest.mock('../../../store/reducers/categoryReducer/useCategoryReducer', () => ({
  useCategoryReducer: () => ({
    categories: mockCategories,
    categoriesLoaded: true,
    setCategories: mockSetCategories,
  }),
}));

describe('useCategory', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('deletes a category and removes it from the stored list', async () => {
    mockRequest.mockResolvedValue({});
    const { result } = renderHook(() => useCategory());

    await act(async () => {
      await result.current.handleDeleteCategory(2);
    });

    expect(mockRequest).toHaveBeenCalledWith(
      URL_CATEGORY_ID('2'),
      MethodsEnum.DELETE,
    );
    expect(mockSetCategories).toHaveBeenCalledWith([mockCategories[0]]);
  });

  it('keeps the category list when deletion fails', async () => {
    mockRequest.mockResolvedValue(undefined);
    const { result } = renderHook(() => useCategory());

    await act(async () => {
      await result.current.handleDeleteCategory(2);
    });

    expect(mockSetCategories).not.toHaveBeenCalled();
  });
});
