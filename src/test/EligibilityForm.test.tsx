import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import EligibilityForm from '../components/EligibilityForm';
import React from 'react';

describe('EligibilityForm', () => {
  it('renders the first step', () => {
    render(<EligibilityForm />);
    expect(screen.getByText(/How old are you\?/i)).toBeInTheDocument();
  });

  it('enables the next button when age is entered', () => {
    render(<EligibilityForm />);
    const input = screen.getByPlaceholderText(/Enter your age/i);
    const nextButton = screen.getByText(/Next Step/i);
    
    expect(nextButton).toBeDisabled();
    fireEvent.change(input, { target: { value: '20' } });
    expect(nextButton).not.toBeDisabled();
  });
});
