import { joinBits } from "../util";
import { crc32 } from "./crc32";
import { encodePalette, IHDR, parseIHDR, parsePLTE } from "./png";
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
        const dataIssue = this.insanityCheck(data)
        if(dataIssue){
            throw TypeError("Data failed "+type+" Chunk sanity test: "+dataIssue)
        }
        this._type = type;
        this._data = data;
    }  
    protected insanityCheck(data: Uint8Array): boolean | string{
        return false
    }

    toRaw(){
        const buffer = new Uint8Array(this.length + 12)
        const out = new DataView(buffer.buffer, 0, this.length + 12)
        out.setUint32(0, this.length)
        out.setUint32(4, this.type)
        buffer.set(this.data, 8)
        out.setUint32(this.length + 8, this.crc)

        return buffer
    }
    private calculateCrc(){
        this._crc = crc32(this.type, this._data)
        return this._crc
    }
    static fromRaw(data: Uint8Array){
        const view = new DataView(data.buffer, 0, data.byteLength)
        const type = view.getUint32(4);

        const contents = data.slice(8, data.byteLength- 4)

        // console.log(data.byteLength)

        const code = chunkCodeReadable(type);
        switch(code){
            case 'IHDR':
                return new IHDRChunk(contents)
            case "PLTE":
                return new PLTEChunk(contents);
            case "tRNS":
                return new tRNSChunk(contents);

            default:
                return new PNGChunk(type, contents)
        }
    }
}

export class IHDRChunk extends PNGChunk{

    private _ihdr?: IHDR
    get ihdr(){
        if(this._ihdr) return this._ihdr
        try{
             this._ihdr = parseIHDR(this.data)
        }
        catch{
            this._ihdr = undefined
        }
        return this._ihdr
    }

    constructor(data: Uint8Array){
        super("IHDR", data)
    }

    override insanityCheck(data: Uint8Array): boolean | string{
        try{
            parseIHDR(data)
        } catch(error: any){
            return error.message || "An error occured"
        }
        return false;
    }
}
export class PLTEChunk extends PNGChunk{

    private _palette?: string[]

    constructor(data: Uint8Array){
        super("PLTE", data)
    }
    override insanityCheck(data: Uint8Array): boolean | string {
        if(( data.length % 3) != 0) return 'PLTE chunk length must be a multiple of 3';
        return false
    }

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
export class tRNSChunk extends PNGChunk{
    
    constructor(data: Uint8Array){
        super("tRNS", data)
    }
    override insanityCheck(data: Uint8Array): boolean | string {
        
        return false
    }

}