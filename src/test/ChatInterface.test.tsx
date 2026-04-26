import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ChatInterface from '../components/ChatInterface';
import React from 'react';

// Mock fetch
global.fetch = vi.fn();

describe('ChatInterface', () => {
  it('renders the initial message', () => {
    render(<ChatInterface />);
    expect(screen.getByText(/Election Process Assistant/i)).toBeInTheDocument();
  });

  it('updates input value on change', () => {
    render(<ChatInterface />);
    const input = screen.getByLabelText('Chat input') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'How do I vote?' } });
    expect(input.value).toBe('How do I vote?');
  });

  it('shows loading state when message is sent', async () => {
    (global.fetch as any).mockResolvedValue({
      json: async () => ({ text: 'Test response' }),
    });

    render(<ChatInterface />);
    const input = screen.getByLabelText('Chat input');
    const sendButton = screen.getByLabelText('Send message');

    fireEvent.change(input, { target: { value: 'Hello' } });
    fireEvent.click(sendButton);

    expect(screen.getByText(/Assistant is thinking/i)).toBeInTheDocument();
  });
});
