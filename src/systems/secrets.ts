import { create } from 'zustand';
import type { SecretId } from '../scene/registry';

interface SecretUiState {
  openId: SecretId | null;
  open: (id: SecretId) => void;
  close: () => void;
}

/** Which secret modal is open right now. */
export const useSecretUi = create<SecretUiState>((set) => ({
  openId: null,
  open: (id) => set({ openId: id }),
  close: () => set({ openId: null }),
}));
