import sharp from 'sharp';
import { existsSync } from 'node:fs';
import jsQR from 'jsqr';
import assert from 'node:assert/strict';

const pasta = 'src/assets/destaques/';
const {data, info} = await sharp(pasta + 'qr-pix.png').ensureAlpha().raw().toBuffer({resolveWithObject:true});
const cartaz = 'materiais/destaques/cartaz-doacao-pix.jpg';
if (existsSync(cartaz)) {
  const original = await sharp(cartaz)
    .extract({left:310, top:690, width:520, height:500}).ensureAlpha().raw().toBuffer();
  assert.ok(data.equals(original), 'O recorte não corresponde ao cartaz.');
  console.log('Recorte idêntico ao original.');
}
const qr = jsQR(new Uint8ClampedArray(data), info.width, info.height);
assert.ok(qr, 'QR ilegível');
assert.ok(qr.data.startsWith('00020126360014br.gov.bcb.pix011418363853000153'), 'Chave Pix divergente');
let crc = 0xffff;
for (const byte of Buffer.from(qr.data.slice(0, -4))) {
  crc ^= byte << 8;
  for (let i = 0; i < 8; i++) crc = ((crc << 1) ^ ((crc & 0x8000) ? 0x1021 : 0)) & 0xffff;
}
assert.equal(crc.toString(16).toUpperCase().padStart(4, '0'), qr.data.slice(-4));
console.log('CRC válido. Chave Pix 18363853000153.');
