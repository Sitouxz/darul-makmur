import { fireEvent, render, screen, within } from '@testing-library/react';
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

const renderRoute = renderAt;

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

  it('renders the editorial home hero and preserves its primary route action', () => {
    renderAt('/');

    const hero = document.querySelector('.dm-home-hero');
    expect(hero).toBeInTheDocument();
    expect(within(hero).getByText('A Home for Spiritual Growth')).toBeInTheDocument();
    expect(within(hero).getByRole('button', { name: 'View Programs' })).toBeInTheDocument();
    expect(within(hero).getByRole('button', { name: 'Donate' })).toBeInTheDocument();

    fireEvent.click(within(hero).getByRole('button', { name: 'View Programs' }));

    expect(screen.getByRole('heading', { level: 1, name: 'Programs & Classes' })).toBeInTheDocument();
  });

  it('uses one complete approved logo in the header without reconstructed copy', () => {
    renderRoute('/');
    expect(screen.getAllByRole('img', { name: 'Masjid Darul Makmur' })).toHaveLength(1);
    expect(screen.queryByText('Masjid • Yishun')).not.toBeInTheDocument();
  });
});
