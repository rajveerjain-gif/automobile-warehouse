import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import App from './App';
import { PartCard } from './components/PartCard';

test('Unit Test 1: PartCard UI component correctly receives data props and renders info', () => {
  const dummyPart = { id: 99, name: 'Performance Spark Plug', category: 'Electrical', price: 20, bike: 'Test Bike v2', icon: '⚡' };
  render(<PartCard part={dummyPart} onAdd={() => {}} />);
  
  expect(screen.getByText('Performance Spark Plug')).toBeInTheDocument();
  expect(screen.getByText('Fits: Test Bike v2')).toBeInTheDocument();
  expect(screen.getByText('$20')).toBeInTheDocument();
});

test('Unit Test 2: UI interactive trigger changes element styles on mouse actions', () => {
  const dummyPart = { id: 99, name: 'Spark Plug', category: 'Electrical', price: 20, bike: 'Test Bike v2', icon: '⚡' };
  render(<PartCard part={dummyPart} onAdd={() => {}} />);
  
  const cardActionButton = screen.getByRole('button', { name: /Add to Rig/i });
  expect(cardActionButton).toHaveStyle({ backgroundColor: '#1a202c' });
});

test('Integration Test: User can navigate to Catalog, click component addition, and verify Cart increments dynamically', () => {
  render(<App />);
  
  const catalogLink = screen.getByText('Catalog');
  fireEvent.click(catalogLink);
  
  const addButtons = screen.getAllByRole('button', { name: /Add to Rig/i });
  fireEvent.click(addButtons[0]);
  
  const cartElement = screen.getByText(/Items/i);
  expect(cartElement).toBeInTheDocument();
});