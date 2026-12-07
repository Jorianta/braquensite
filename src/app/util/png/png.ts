import { encodeColor } from "../color"
import { joinBits, swap32 } from "../util"
import { IEND, PNG_SIGNATURE, chunkCode, chunkCodeReadable } from "./pngUtil"

export function parsePLTE(data: Uint8Array){
    console.log(data)
    if(( data.length % 3) != 0) throw SyntaxError('PLTE chunk length must be a multiple of 3')

    let palette: string[] = []
    let color = -1;
    for(let i = 0; i < data.length; i++){
        if((i%3) == 0) {
            color += 1
            palette[color] = '#';
        }
        let hex = data[i].toString(16);
        if(hex.length < 2) hex = '0' + hex;
        palette[color]+=hex
    }
    return palette
}
export function encodePalette(palette: string[])
{   
    let data = new Uint8Array(palette.length * 3)
    for(let idx = 0; idx < palette.length; idx++){
        const color = palette[idx]
        const c = encodeColor(color) ?? [0,0,0]
        data.set(c, idx*3)
    }
    return data
}
export function parseIHDR(data: Uint8Array){
    if(data.length != 13) throw TypeError('Bad IHDR chunk')
    const width = joinBits(8, ...data.slice(0,4))
    const height = joinBits(8, ...data.slice(4,8))
    const [depth, colorType, compression, filter, interlace] = data.slice(8, 13)
    return {
        width: swap32(width),
        height: swap32(height),
        depth: depth,
        colorType: colorType,
        compression: compression,
        filter: filter,
        interlace: interlace
    }
}

export async function getChunk<R>(png: Blob, code: string | number, parser: (data: Uint8Array) => R): Promise<R | undefined> {
    if(typeof code == 'string') code = chunkCode(code);
    console.log('looking for chunk: ', chunkCodeReadable(code))

    const stream = png.stream()
    const reader = stream.getReader({mode: 'byob'})

    if(! await _is_png(reader))  {
        reader.releaseLock()
        throw TypeError("Blob is missing png signature")
    }

    const DATA = await _gotoChunk(reader, code)
    if(DATA == null) return DATA

    return parser(DATA)
    
}
export async function _gotoChunk(reader: ReadableStreamBYOBReader, code: string | number) {
    
    let c = 0;
    let DATA: Uint8Array<ArrayBuffer> | undefined;
    while(c != code && c != IEND){
        [c, DATA] = await _read_chunk(reader)
        console.log('read chunk: ', chunkCodeReadable(c))
        
    }

    if((code == IEND && code != c) || DATA == null){
        return undefined
    }
    return DATA
}
export async function _read_chunk(reader: ReadableStreamBYOBReader): Promise<[number, Uint8Array<ArrayBuffer>]> {
    let [length, type] = (await reader.read(new Uint32Array(new ArrayBuffer(8)))).value ?? [null, null]

    if(length == null || type == null) throw TypeError('Bad chunk')
        
    length = swap32(length)

    const CHUNK =  length > 0 ? ((await reader.read(new Uint8Array(new ArrayBuffer(length)))).value ?? null) : new Uint8Array()

    const [CRC] = (await reader.read(new Uint32Array(new ArrayBuffer(4)))).value ?? [null]

    if(CHUNK == null) throw TypeError('Bad chunk')

    return [type, CHUNK]
}

async function _parseChunk<T>(reader: ReadableStreamBYOBReader, parse: (code: number, length: number, reader: ReadableStreamBYOBReader) => T){
    let [length, type] = (await reader.read(new Uint32Array(new ArrayBuffer(8)))).value ?? [null, null]

    if(length == null || type == null) throw TypeError('Bad chunk header')
        
    length = swap32(length)
    console.log(chunkCodeReadable(type??0))

    const CHUNK =  await parse(type, length, reader);

    const [CRC] = (await reader.read(new Uint32Array(new ArrayBuffer(4)))).value ?? [null]

    return CHUNK
}



// check for png signature
export async function is_png(blob: Blob){
    const stream = blob.stream()
    const reader = stream.getReader({mode: 'byob'})
    const out = await _is_png(reader)
    reader.releaseLock();
    return out;
}
async function _is_png(reader: ReadableStreamBYOBReader){
    const out = await reader.read(new Uint8Array(new ArrayBuffer(8), 0, 8)).then(v => {
        return v.value?.every((v,i) => v ==  PNG_SIGNATURE[i]) ?? false
    })
    return out;
}

export function IHDRisColorType<P extends PNGColorType>(object: any, colorType: P): object is IHDR<P>{
    const type = object.colorType
    const depth = object.depth
    if(!(typeof object.width == 'number'
        && typeof object.height == 'number'
        && typeof depth == 'number'
        && typeof type == 'number' && type === colorType
        && object.compression === 0
        && typeof object.filter == 'number'
        && typeof object.interlace == 'number')
    ) {
        console.log('a')
        return false;
    }

    return PNGColorTypeAllowedDepth[type as PNGColorType].includes(depth);
}

export interface IHDR<T extends PNGColorType>{
    width: number
    height: number
    depth: PNGColorDepth<T>
    colorType: PNGColorType
    compression: number
    filter: number
    interlace: number
}

export interface CHUNK{
    
}

export enum PNGColorType{
    GRAYSCALE = 0,
    RGB = 2,
    PALETTE = 3,
    GRAYSCALE_ALPHA = 4,
    RGB_ALPHA = 6
}
const PNGColorTypeAllowedDepth: {[key in PNGColorType]: number[]} = {
    0: [1,2,4,8,16],
    2: [8, 16],
    3: [1,2,4,8],
    4: [8, 16],
    6: [8, 16]
}

type PNGColorDepth<T extends PNGColorType> =    T extends PNGColorType.GRAYSCALE ? 1 | 2 | 4 | 8 | 16 : 
                                                T extends PNGColorType.PALETTE ? 1 | 2 | 4 | 8 : 
                                                8 | 16