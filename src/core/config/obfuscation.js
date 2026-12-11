/**
 * Light-weight obfuscation for build-time environment values.
 *
 * This is the React Native counterpart of what `envied` does in Flutter: values are XOR-ed with a
 * random per-build key so they do not show up as plain strings in the app config or the bundle.
 *
 * IMPORTANT: this is obfuscation, not encryption. Anything shipped inside an app can be recovered
 * by a determined attacker. Never ship server-side secrets in a client app.
 *
 * Why plain CommonJS JavaScript (with `obfuscation.d.ts` for the types)?
 * `app.config.ts` is loaded by Node as CommonJS and cannot import other `.ts` files, while the app
 * (Metro / Hermes) needs the very same code at runtime. One dependency-free JS file serves both.
 */

function utf8Bytes(text) {
  const encoded = encodeURIComponent(text);
  const bytes = [];
  for (let i = 0; i < encoded.length; i++) {
    if (encoded[i] === '%') {
      bytes.push(parseInt(encoded.slice(i + 1, i + 3), 16));
      i += 2;
    } else {
      bytes.push(encoded.charCodeAt(i));
    }
  }
  return bytes;
}

function fromUtf8Bytes(bytes) {
  const encoded = bytes.map((byte) => '%' + byte.toString(16).padStart(2, '0')).join('');
  return decodeURIComponent(encoded);
}

function keyBytes(keyHex) {
  const bytes = [];
  for (let i = 0; i + 1 < keyHex.length; i += 2) {
    bytes.push(parseInt(keyHex.slice(i, i + 2), 16));
  }
  if (bytes.length === 0) {
    throw new Error('Obfuscation key must be a non-empty hex string');
  }
  return bytes;
}

function obfuscate(text, keyHex) {
  const key = keyBytes(keyHex);
  return utf8Bytes(text)
    .map((byte, index) => (byte ^ key[index % key.length]).toString(16).padStart(2, '0'))
    .join('');
}

function deobfuscate(hex, keyHex) {
  const key = keyBytes(keyHex);
  const bytes = [];
  for (let i = 0; i + 1 < hex.length; i += 2) {
    bytes.push(parseInt(hex.slice(i, i + 2), 16) ^ key[(i / 2) % key.length]);
  }
  return fromUtf8Bytes(bytes);
}

function obfuscateRecord(record, keyHex) {
  const values = {};
  for (const name of Object.keys(record)) {
    values[name] = obfuscate(record[name], keyHex);
  }
  return { key: keyHex, values };
}

function deobfuscateRecord(obfuscated) {
  const record = {};
  for (const name of Object.keys(obfuscated.values)) {
    record[name] = deobfuscate(obfuscated.values[name], obfuscated.key);
  }
  return record;
}

module.exports = { obfuscate, deobfuscate, obfuscateRecord, deobfuscateRecord };
