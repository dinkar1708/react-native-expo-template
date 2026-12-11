export interface ObfuscatedRecord {
  /** Random key as a hex string. */
  key: string;
  /** Each value XOR-ed with the key and hex encoded. */
  values: Record<string, string>;
}

export function obfuscate(text: string, keyHex: string): string;
export function deobfuscate(hex: string, keyHex: string): string;
export function obfuscateRecord(record: Record<string, string>, keyHex: string): ObfuscatedRecord;
export function deobfuscateRecord(obfuscated: ObfuscatedRecord): Record<string, string>;
