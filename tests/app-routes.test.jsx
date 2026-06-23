import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import App from '../src/App';

const routes = [
  ['/', 'Masjid Darul Makmur'],
  ['/programs', 'Programs & Classes'],
  ['/booking', 'Facility Booking'],
  ['/directory', 'Local Directory'],
  ['/ustaz', 'Ask an Ustaz'],
  ['/media', 'Watch & Visit'],
  ['/capacity', 'Mosque Capacity'],
  ['/donate', 'Donate to Darul Makmur'],
  ['/volunteer', 'Serve Your Community'],
];

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

describe('app routes', () => {
  it.each(routes)('renders %s with its named H1', (path, heading) => {
    renderAt(path);

    expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
  });

  it('navigates from the home capacity strip to Mosque Capacity', () => {
    renderAt('/');

    fireEvent.click(screen.getByRole('button', { name: /Mosque is filling up/i }));

    expect(screen.getByRole('heading', { level: 1, name: 'Mosque Capacity' })).toBeInTheDocument();
  });
});
