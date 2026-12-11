import { fireEvent, screen } from '@testing-library/react-native';

import { useCounterStore } from '@/feature/counter/providers/counterStore';
import { CounterPage } from '@/feature/counter/views/CounterPage';

import { renderScreen } from '../helpers/renderScreen';

describe('CounterPage', () => {
  beforeEach(() => useCounterStore.getState().reset());

  it('starts at zero', async () => {
    await renderScreen(<CounterPage />);
    expect(screen.getByTestId('counter_value')).toHaveTextContent('0');
  });

  it('increments, decrements and resets', async () => {
    await renderScreen(<CounterPage />);

    await fireEvent.press(screen.getByTestId('counter_increment'));
    await fireEvent.press(screen.getByTestId('counter_increment'));
    expect(screen.getByTestId('counter_value')).toHaveTextContent('2');

    await fireEvent.press(screen.getByTestId('counter_decrement'));
    expect(screen.getByTestId('counter_value')).toHaveTextContent('1');

    await fireEvent.press(screen.getByTestId('counter_reset'));
    expect(screen.getByTestId('counter_value')).toHaveTextContent('0');
  });

  it('does not go below zero', async () => {
    await renderScreen(<CounterPage />);
    await fireEvent.press(screen.getByTestId('counter_decrement'));
    expect(screen.getByTestId('counter_value')).toHaveTextContent('0');
  });
});
