import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from '../components/Input';

describe('Input', () => {
  it('renders input with label', () => {
    render(<Input label="Test Input" />);
    expect(screen.getByLabelText(/test input/i)).toBeInTheDocument();
  });

  it('shows error message when provided', () => {
    render(<Input label="Test Input" error="This field is required" />);
    expect(screen.getByText(/this field is required/i)).toBeInTheDocument();
  });

  it('marks field as required', () => {
    render(<Input label="Test Input" required />);
    const requiredIndicator = screen.getByLabelText(/required/i);
    expect(requiredIndicator).toBeInTheDocument();
  });

  it('handles user input', async () => {
    const user = userEvent.setup();
    render(<Input label="Test Input" />);
    
    const input = screen.getByLabelText(/test input/i) as HTMLInputElement;
    await user.type(input, 'test value');

    expect(input.value).toBe('test value');
  });

  it('applies aria attributes for accessibility', () => {
    render(<Input label="Test Input" error="Error message" id="test-input" />);
    
    const input = screen.getByLabelText(/test input/i);
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute('aria-describedby', 'test-input-error');
  });
});

