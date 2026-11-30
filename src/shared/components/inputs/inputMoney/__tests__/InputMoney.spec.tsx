import { fireEvent, render, screen } from '@testing-library/react';

import InputMoney from '../InputMoney';

describe('InputMoney', () => {
  it('formats the value as currency with two decimal places', () => {
    render(<InputMoney value={12.5} onChange={jest.fn()} />);

    expect(screen.getByRole('textbox')).toHaveProperty('value', '12,50');
    expect(screen.getByText('R$')).toBeDefined();
  });

  it('uses the supplied prefix', () => {
    render(<InputMoney addonBefore="Kg" value={2} onChange={jest.fn()} />);

    expect(screen.getByText('Kg')).toBeDefined();
  });

  it('sends the entered digits as a decimal number', () => {
    const onChange = jest.fn();
    render(<InputMoney value={0} onChange={onChange} />);

    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: '12a34' },
    });

    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({
        target: expect.objectContaining({ value: '12.34' }),
      }),
    );
  });
});
