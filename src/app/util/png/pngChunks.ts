import { joinBits } from "../util";
import { crc32 } from "./crc32";
import { encodePalette, parsePLTE } from "./png";
import { chunkCode, chunkCodeReadable } from "./pngUtil";

export class PNGChunk{
    private _data: Uint8Array;
    private _type: number;

    private _crc = 0;
    private _dirtyCrc = true

    public get type(){
        return this._type
    }
    public get data(){
        return this._data
    }
    public set data(data: Uint8Array){
        this._data = data
        this._dirtyCrc = true
    }

    public getTypeString(){
        return chunkCodeReadable(this._type)
    }
    
    public get length(){
        return this._data.byteLength
    }
    public get crc(){
        if(!this._dirtyCrc) return this._crc;
        return this.calculateCrc()
    }   
    
    constructor(type: string | number, data: Uint8Array){
        if(typeof type === 'string') type = chunkCode(type)
        this._type = type;
        this._data = data;
    }   
    toRaw(){
        const buffer = new Uint8Array(this.length + 12)
        const out = new DataView(buffer.buffer, 0, this.length + 12)
        out.setUint32(0, this.length)
        out.setUint32(4, this.type)
        buffer.set(this.data, 8)
        out.setFloat32(this.crc, this.length + 8)

        return buffer
    }
    private calculateCrc(){
        this._crc = crc32(this.type, this._data)
        return this._crc
    }
    static fromRaw(data: Uint8Array){
        const view = new DataView(data.buffer)
        const type = view.getUint32(4);

        const code = chunkCodeReadable(type);
        switch(code){
            case "PLTE":
                return new PLTEChunk(type, data.slice(8, data.length - 4));

            default:
                return new PNGChunk(type, data.slice(8, data.length - 4))
        }
    }
}
export class PLTEChunk extends PNGChunk{
    private _palette?: string[]

    get palette(){
        if(this._palette) return this._palette
        this._palette = parsePLTE(this.data)
        return this._palette
    }

    set palette(p: string[]){
        this.data = encodePalette(p)
        this._palette = p
    }

    setColor(idx: number, color: string){
        if(idx > this.palette.length) throw ReferenceError("Cannot exceed palette length by more than 1")

        this.palette[idx] = color;
        this.data = encodePalette(this.palette)
    }
}