import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import PollingBoothPage from '../app/polling-booth/page';
import React from 'react';

// Mock Google Maps
vi.mock('@react-google-maps/api', () => ({
  useJsApiLoader: () => ({ isLoaded: true, loadError: null }),
  GoogleMap: () => <div data-testid="google-map">Map</div>,
  Marker: () => null,
}));

describe('PollingBoothPage', () => {
  it('renders the booth finder title', () => {
    render(<PollingBoothPage />);
    expect(screen.getByRole('heading', { name: /Find Your Polling Booth/i })).toBeInTheDocument();
  });

  it('renders the map container', () => {
    render(<PollingBoothPage />);
    expect(screen.getByTestId('google-map')).toBeInTheDocument();
  });
});
