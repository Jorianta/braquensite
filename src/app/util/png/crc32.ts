/**
 * Stolen from mozilla: https://github.com/mdn/dom-examples/blob/main/streams/grayscale-png/crc32.js#L34
 * This file contains the logic to create CRC32 checksums for PNG chunks.
 */

import { chunkCodeReadable } from "./pngUtil";


// Initialize CRC Table
const CRC_TABLE = createCrcTable();

function createCrcTable() {
  const crcTable = [];
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = ((c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1));
    }
    crcTable[n] = c;
  }

  return crcTable;
}


export function crc32(type: number | string, Data: Uint8Array) {
  if(typeof type == 'number') type = chunkCodeReadable(type)

  const uint8Array = new Uint8Array(Data.byteLength + 4);
  uint8Array.set(type.split('').map(str => str.charCodeAt(0)), 0);
  uint8Array.set(new Uint8Array(Data), 4);

  let crc = 0 ^ (-1);

  for (const byte of uint8Array) {
    crc = (crc >>> 8) ^ CRC_TABLE[(crc ^ byte) & 0xFF];
  }

  return (crc ^ (-1)) >>> 0;
}