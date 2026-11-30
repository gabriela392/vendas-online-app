import { act, renderHook, waitFor } from '@testing-library/react';
import type { ChangeEvent } from 'react';

import { URL_CATEGORY, URL_CATEGORY_ID } from '../../../shared/constants/urls';
import { MethodsEnum } from '../../../shared/enums/methods.enum';
import { useInsertCategory } from './useInsertCategory';

const mockRequest = jest.fn();
const mockNavigate = jest.fn();
const mockSetCategories = jest.fn();

jest.mock('react-router-dom', () => ({
  useNavigate: () => mockNavigate,
}));

jest.mock('../../../shared/hooks/useRequests', () => ({
  useRequests: () => ({ request: mockRequest }),
}));

jest.mock('../../../store/reducers/categoryReducer/useCategoryReducer', () => ({
  useCategoryReducer: () => ({ setCategories: mockSetCategories }),
}));

describe('useInsertCategory editing', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockRequest.mockImplementation(
      async (
        url: string,
        method: string,
        saveGlobal?: (data: unknown) => void,
      ) => {
        let response: unknown;
        if (url === URL_CATEGORY_ID('7') && method === MethodsEnum.GET) {
          response = { id: 7, name: 'Antiga', amountProducts: 0 };
        } else if (url === URL_CATEGORY_ID('7') && method === MethodsEnum.PUT) {
          response = { id: 7, name: 'Nova', amountProducts: 0 };
        } else if (url === URL_CATEGORY && method === MethodsEnum.GET) {
          response = [{ id: 7, name: 'Nova', amountProducts: 0 }];
        }

        if (saveGlobal && response !== undefined) {
          saveGlobal(response);
        }

        return response;
      },
    );
  });

  it('loads the category and saves its updated name', async () => {
    const { result } = renderHook(() => useInsertCategory('7'));

    await waitFor(() => {
      expect(result.current.name).toBe('Antiga');
    });

    act(() => {
      result.current.handleOnChange({
        target: { value: ' Nova ' },
      } as ChangeEvent<HTMLInputElement>);
    });

    await act(async () => {
      await result.current.saveCategory();
    });

    expect(mockRequest).toHaveBeenCalledWith(
      URL_CATEGORY_ID('7'),
      MethodsEnum.PUT,
      undefined,
      { name: 'Nova' },
    );
    expect(mockSetCategories).toHaveBeenCalledWith([
      { id: 7, name: 'Nova', amountProducts: 0 },
    ]);
    expect(mockNavigate).toHaveBeenCalledWith('/category');
  });
});
