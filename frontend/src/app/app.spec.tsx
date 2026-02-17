import { render, screen, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import App from './app';

// Mock fetch globally
global.fetch = vi.fn();

describe('App', () => {
  beforeEach(() => {
    // Reset mocks before each test
    vi.clearAllMocks();
  });

  it('should render the shopping list title', async () => {
    // Arrange
    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => [],
    });

    // Act
    render(<App />);

    // Assert
    expect(screen.getByText('Einkaufsliste')).toBeTruthy();
  });

  it('should display loading state initially', () => {
    // Arrange
    (global.fetch as any).mockImplementation(() => new Promise(() => {}));

    // Act
    render(<App />);

    // Assert
    expect(screen.getByText('Loading...')).toBeTruthy();
  });

  it('should display items after loading', async () => {
    // Arrange
    const mockItems = [
      { id: '1', name: 'Milk', bought: false },
      { id: '2', name: 'Bread', bought: true },
    ];

    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockItems,
    });

    // Act
    render(<App />);

    // Assert
    await waitFor(() => {
      expect(screen.getByText('Milk')).toBeTruthy();
      expect(screen.getByText('Bread')).toBeTruthy();
    });
  });

  it('should display error message when fetch fails', async () => {
    // Arrange
    (global.fetch as any).mockResolvedValueOnce({
      ok: false,
    });

    // Act
    render(<App />);

    // Assert
    await waitFor(() => {
      expect(screen.getByText('Failed to fetch items')).toBeTruthy();
    });
  });
});
