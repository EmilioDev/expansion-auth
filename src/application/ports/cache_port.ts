
export interface CachePort {
  set(key: string, value: string): Promise<boolean>;
  get(key: string): Promise<string | null>;
  disconnect(): Promise<void>;
}
