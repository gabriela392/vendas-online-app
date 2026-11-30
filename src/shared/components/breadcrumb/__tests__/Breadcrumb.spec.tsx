import { fireEvent, render, screen } from '@testing-library/react';

import Breadcrumb from '../Breadcrumb';

const mockNavigate = jest.fn();

jest.mock('react-router-dom', () => ({
  useNavigate: () => mockNavigate,
}));

describe('Breadcrumb', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('navigates when a breadcrumb item has a destination', () => {
    render(
      <Breadcrumb
        listBreadcrumb={[
          { name: 'HOME', navigateTo: '/' },
          { name: 'CATEGORIAS' },
        ]}
      />,
    );

    fireEvent.click(screen.getByText('HOME'));

    expect(mockNavigate).toHaveBeenCalledWith('/');
  });

  it('renders the current breadcrumb item without navigation', () => {
    render(<Breadcrumb listBreadcrumb={[{ name: 'CATEGORIAS' }]} />);

    fireEvent.click(screen.getByText('CATEGORIAS'));

    expect(mockNavigate).not.toHaveBeenCalled();
  });
});
