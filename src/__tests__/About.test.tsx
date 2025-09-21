import { render, screen } from '@testing-library/react';
import AboutUs from '../components/About';

jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}));

const members = [
  {
    name: 'John Doe',
    role: 'Frontend Developer',
    github: 'https://github.com/johndoe',
    photo: '',
    bio: 'John is a great developer.',
    contributions: ['Feature A', 'Feature B'],
  },
];

describe('AboutUs component', () => {
  it('renders the team members', () => {
    render(<AboutUs members={members} />);

    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Frontend Developer')).toBeInTheDocument();
    expect(screen.getByText('John is a great developer.')).toBeInTheDocument();
    expect(screen.getByText('Feature A')).toBeInTheDocument();
    expect(screen.getByText('Feature B')).toBeInTheDocument();
  });
});
