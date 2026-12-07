import { swap32 } from "../util";

export const PNG_SIGNATURE = new Uint8Array([137,80,78,71,13,10,26,10])
export const IEND = chunkCode('IEND')

export function chunkCode(code: string){
    let sum = 0;
    for(let i = 0 ; i < 4 ; i++){
        sum += (code.charCodeAt(3-i) << (8*i))
    }
    // console.log(swap32(sum))
    return sum
}
export function chunkCodeReadable(code: number){
    let str = ''
    // console.log('code: ', code)
    for(let i = 0 ; i < 4 ; i++){
        str = String.fromCharCode(code & 255) + str
        code >>= 8
    }

    return str

}
export enum PNGChunkComponent {
    LENGTH = 0,
    TYPE = 1,
    DATA = 2,
    CRC = 3
}

