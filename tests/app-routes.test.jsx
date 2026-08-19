import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from '../src/App';

const routes = [
  ['/', 'A Home for Spiritual Growth'],
  ['/programs', 'Programs & Classes'],
  ['/booking', 'Facility Booking'],
  ['/directory', 'Local Directory'],
  ['/explore', 'Curious About Islam?'],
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

function completeVolunteerForm() {
  fireEvent.change(screen.getByPlaceholderText('Ahmad bin Abdullah'), { target: { value: 'Ahmad' } });
  fireEvent.change(screen.getByPlaceholderText('ahmad@email.com'), { target: { value: 'ahmad@example.com' } });
  fireEvent.change(screen.getByDisplayValue('Select a category...'), { target: { value: 'tech' } });
  fireEvent.change(screen.getByDisplayValue('Select your availability...'), { target: { value: 'weekly' } });
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.stubGlobal('scrollTo', vi.fn());
});

describe('app routes', () => {
  it.each(routes)('renders %s with its named H1', (path, heading) => {
    renderAt(path);

    expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
  });

  it('routes the home explore-Islam invitation to the New Here page', () => {
    renderAt('/');

    const invite = document.querySelector('.dm-home-invite');
    expect(invite).toBeInTheDocument();
    fireEvent.click(within(invite).getByRole('button', { name: /Start Here/i }));

    expect(screen.getByRole('heading', { level: 1, name: 'Curious About Islam?' })).toBeInTheDocument();
  });

  it('offers the New Here entry point in the header navigation', () => {
    renderAt('/');

    fireEvent.click(screen.getByRole('button', { name: 'New Here?' }));

    expect(screen.getByRole('heading', { level: 1, name: 'Curious About Islam?' })).toBeInTheDocument();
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
    expect(within(hero).getByRole('heading', { level: 1, name: 'A Home for Spiritual Growth' })).toBeInTheDocument();
    expect(within(hero).getByText('Masjid Darul Makmur')).toBeInTheDocument();
    expect(within(hero).getByRole('button', { name: 'View Programs' })).toBeInTheDocument();
    expect(within(hero).getByRole('button', { name: 'Donate' })).toBeInTheDocument();

    fireEvent.click(within(hero).getByRole('button', { name: 'View Programs' }));

    expect(screen.getByRole('heading', { level: 1, name: 'Programs & Classes' })).toBeInTheDocument();
  });

  it('renders the real mosque image beside the home hero copy', () => {
    renderRoute('/');

    const hero = document.querySelector('.dm-home-hero');
    const image = within(hero).getByRole('img', { name: 'Architectural cutout of Masjid Darul Makmur in Yishun' });

    expect(hero).toHaveClass('dm-home-hero--with-image');
    expect(image).toHaveClass('dm-home-hero-image');
    expect(image).toHaveAttribute(
      'src',
      '/images/darul-makmur-mosque-cutout.png',
    );
    expect(image).not.toHaveAttribute('title');
    expect(screen.getByRole('heading', { name: 'A Home for Spiritual Growth' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'View Programs' })).toBeInTheDocument();
  });

  it('uses one complete approved logo in the header without reconstructed copy', () => {
    renderRoute('/');
    expect(screen.getAllByRole('img', { name: 'Masjid Darul Makmur' })).toHaveLength(1);
    expect(screen.queryByText('Masjid • Yishun')).not.toBeInTheDocument();
  });
  it('filters programs to Youth without retaining Quran Recitation', () => {
    renderAt('/programs');

    const youth = screen.getByRole('button', { name: 'Youth' });
    expect(youth).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(youth);

    expect(screen.getByText('Youth Futsal Tournament')).toBeInTheDocument();
    expect(screen.queryByText('Quran Recitation for Adults')).not.toBeInTheDocument();
    expect(youth).toHaveAttribute('aria-pressed', 'true');
  });

  it('publishes Ustaz tab, panel, and accordion answer relationships', () => {
    renderAt('/ustaz');

    const tablist = screen.getByRole('tablist');
    const ask = within(tablist).getByRole('tab', { name: 'Ask a Question' });
    const answered = within(tablist).getByRole('tab', { name: 'Answered Questions' });
    expect(ask).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel', { name: 'Ask a Question' })).toHaveAttribute('id', ask.getAttribute('aria-controls'));

    fireEvent.click(answered);
    expect(answered).toHaveAttribute('aria-selected', 'true');
    const question = 'Is it permissible to miss Friday prayers due to work?';
    const trigger = screen.getByRole('button', { name: question });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('region', { name: question })).toHaveAttribute('id', trigger.getAttribute('aria-controls'));
  });

  it('keeps program registration in an accessible focus-managed dialog', async () => {
    renderAt('/programs');

    const program = screen.getByRole('heading', { level: 3, name: 'Quran Recitation for Adults' }).closest('article');
    const trigger = within(program).getByRole('button', { name: 'Register Now' });
    trigger.focus();
    fireEvent.click(trigger);

    const dialog = await screen.findByRole('dialog', { name: 'Register: Quran Recitation for Adults' });
    await waitFor(() => expect(dialog).toHaveFocus());
    const close = within(dialog).getByRole('button', { name: 'Close dialog' });
    fireEvent.keyDown(dialog, { key: 'Tab' });
    expect(close).toHaveFocus();
    within(dialog).getByRole('button', { name: 'Continue' }).focus();
    fireEvent.keyDown(dialog, { key: 'Tab' });
    expect(close).toHaveFocus();

    fireEvent.keyDown(close, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('retains the Zakat purpose description when selected for donation', () => {
    renderAt('/donate');

    fireEvent.click(screen.getByRole('button', { name: 'Zakat', exact: true }));

    expect(screen.getByText('Fulfil your annual zakat obligation. Distributed to eligible recipients by MUIS.')).toBeInTheDocument();
  });

  it('publishes Zakat selection state to assistive technology', () => {
    renderAt('/donate');

    const zakat = screen.getByRole('button', { name: 'Zakat', exact: true });
    expect(zakat).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(zakat);

    expect(zakat).toHaveAttribute('aria-pressed', 'true');
  });

  it('publishes selected booking date and session state to assistive technology', () => {
    renderAt('/booking');

    const functionHall = screen.getByRole('heading', { level: 3, name: 'Function Hall' }).closest('article');
    expect(functionHall).not.toBeNull();
    fireEvent.click(within(functionHall).getByRole('button', { name: 'Check Availability' }));

    const date = screen.getByRole('button', { name: 'Fri, 12 Jun', exact: true });
    expect(date).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(date);
    expect(date).toHaveAttribute('aria-pressed', 'true');

    const afternoon = screen.getByRole('button', { name: 'Select Afternoon session, 1:00 PM – 5:00 PM', exact: true });
    expect(afternoon).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(afternoon);
    expect(afternoon).toHaveAttribute('aria-pressed', 'true');
  });

  it('announces unavailable booking sessions by their visible status and time', () => {
    renderAt('/booking');

    const functionHall = screen.getByRole('heading', { level: 3, name: 'Function Hall' }).closest('article');
    expect(functionHall).not.toBeNull();
    fireEvent.click(within(functionHall).getByRole('button', { name: 'Check Availability' }));
    fireEvent.click(screen.getByRole('button', { name: 'Fri, 12 Jun', exact: true }));

    expect(screen.getByRole('button', { name: 'Booked session, Morning, 8:00 AM – 12:00 PM', exact: true })).toBeDisabled();
  });

  it('associates Volunteer labels with its input, select, and textarea controls', () => {
    renderAt('/volunteer');

    expect(screen.getByLabelText('Full Name*', { exact: true })).toBeInTheDocument();
    expect(screen.getByLabelText('Volunteer Category*', { exact: true })).toBeInTheDocument();
    expect(screen.getByLabelText('Tell Us About Yourself')).toBeInTheDocument();
  });

  it('keeps Volunteer on the form and shows its existing error after a non-ok submission response', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({ message: 'Temporary failure' }), {
      status: 500,
      headers: { 'content-type': 'application/json' },
    })));
    renderAt('/volunteer');
    completeVolunteerForm();

    fireEvent.click(screen.getByRole('button', { name: 'Submit Volunteer Interest' }));

    expect(await screen.findByText(/JazakAllah Khair!|Submission failed\. Please try again or contact us directly\./)).toHaveTextContent('Submission failed. Please try again or contact us directly.');
    expect(screen.queryByText('JazakAllah Khair!')).not.toBeInTheDocument();
  });

  it('shows Volunteer success after an ok submission response', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({ accepted: true }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    })));
    renderAt('/volunteer');
    completeVolunteerForm();

    fireEvent.click(screen.getByRole('button', { name: 'Submit Volunteer Interest' }));

    expect(await screen.findByText('JazakAllah Khair!')).toBeInTheDocument();
  });
});
