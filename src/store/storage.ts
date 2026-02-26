import {createMMKV} from 'react-native-mmkv';

type KVLike = {
  getString: (key: string) => string | undefined;
  set: (key: string, value: string | number | boolean) => void;
  remove: (key: string) => void;
};

class MemoryKV implements KVLike {
  private map = new Map<string, string>();

  getString(key: string) {
    return this.map.get(key);
  }

  set(key: string, value: string | number | boolean) {
    this.map.set(key, String(value));
  }

  remove(key: string) {
    this.map.delete(key);
  }
}

let baseStorage: KVLike;

try {
  baseStorage = createMMKV({id: 'nalu-mmkv', encryptionKey: 'nalu_local_store'});
} catch {
  baseStorage = new MemoryKV();
}

export const mmkv = baseStorage;
const lastPersistedValueByKey = new Map<string, string>();

export const mmkvStorage = {
  getItem: (name: string): string | null => {
    const value = mmkv.getString(name);
    return value ?? null;
  },
  setItem: (name: string, value: string): void => {
    if (lastPersistedValueByKey.get(name) === value) {
      return;
    }
    lastPersistedValueByKey.set(name, value);
    mmkv.set(name, value);
  },
  removeItem: (name: string): void => {
    lastPersistedValueByKey.delete(name);
    mmkv.remove(name);
  },
};
