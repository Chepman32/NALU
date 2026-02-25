import {useNaluStore} from '../src/store/useNaluStore';

describe('Nalu bootstrap', () => {
  it('initializes the core tank state', () => {
    const state = useNaluStore.getState();

    expect(state.tank.id).toBeTruthy();
    expect(state.fish.length).toBeGreaterThan(0);
    expect(state.preferences.focusDuration).toBeGreaterThan(0);
  });
});
