import { Type } from "@angular/core";
import { chunkCode, chunkCodeReadable, IEND, PNG_SIGNATURE, PNGChunkComponent } from "./pngUtil";
import { joinBits, swap32 } from "../util";
import { PLTEChunk, PNGChunk } from "./pngChunks";
import { Signature } from "typescript";

export class PNGParser {

    private signed = false;
    
    private chunkInProcess: Uint8Array = new Uint8Array(0);
    private chunkstart = 0;
    private pointer = 0;
    get readableBytes(){
        return this.chunkInProcess.byteLength - this.pointer
    }

    get readyToRead(){
        switch(this.chunkReadState){
            case PNGChunkComponent.DATA:
                return this.readableBytes >= this.expectedLength
            default:
                return this.readableBytes >= 4
        }
    }

    private chunkReadState: PNGChunkComponent = PNGChunkComponent.LENGTH;

    private expectedLength = 0
    private type: number

    constructor(protected chunkProcessor: (chunk: PNGChunk | Uint8Array) => void){
        
    }

    addBytes(array: Uint8Array){

        const temp = new Uint8Array(this.chunkInProcess.byteLength + array.byteLength)
        temp.set(this.chunkInProcess)
        temp.set(array, this.chunkInProcess.byteLength)
        this.chunkInProcess = temp

        while(this.readyToRead)
            this.tryStepChunkState()
    }

    // this sucks
    private tryStepChunkState(){
        if(!this.signed){
            if(this.readableBytes < 8) return;
            
            const signature = this.chunkInProcess.slice(0,8)
            if(!signature.every((v,i) => v ==  PNG_SIGNATURE[i])) {
                console.log(this.chunkInProcess)
                throw TypeError('This stream is not a png')
            }

            this.signed = true
            this.chunkProcessor(signature)
            this.pointer = 8;
            this.chunkstart = 8;
            return
        }

        switch(this.chunkReadState){
            case PNGChunkComponent.LENGTH:
                if(this.readableBytes >= 4){
                    this.expectedLength = swap32(joinBits(8, ...this.chunkInProcess.slice(this.pointer,this.pointer+4)))
                    this.pointer += 4
                    this.chunkReadState += 1
                }
                break;
            case PNGChunkComponent.TYPE:
                if(this.readableBytes >= 4){
                    this.pointer += 4
                    this.chunkReadState += 1
                }
                break;
            case PNGChunkComponent.DATA:
                if(this.readableBytes >= this.expectedLength){
                    this.pointer += this.expectedLength
                    this.chunkReadState += 1
                }
                break;
            case PNGChunkComponent.CRC:
                if(this.readableBytes >= 4){
                    this.chunkReadState = 0
                    this.pointer += 4
                    this.handleChunk()
                }
        }
    }

    handleChunk(){
        this.chunkProcessor(PNGChunk.fromRaw(this.chunkInProcess.slice(this.chunkstart, this.pointer)))
        this.chunkstart = this.pointer
    }
    
}


export class PNGStreamTransform implements Transformer {
    
    private processor?: PNGParser
    
    constructor(private chunkProcessor: (chunk: PNGChunk) => Uint8Array){
    }
    
    transform(chunk: Uint8Array, controller: TransformStreamDefaultController){
        
        if(!this.processor) this.processor = new PNGParser((chunk) => {

            if(!(chunk instanceof PNGChunk)) {
                controller.enqueue(chunk)
                return;
            }
            console.log("Queuing chunk of type ", chunkCodeReadable(chunk.type))
            controller.enqueue(this.chunkProcessor(chunk))
        })

        this.processor.addBytes(chunk)        
    }
}

export class PNGStreamPaletteTransform extends PNGStreamTransform {

    constructor(palette : string[]){

        super((chunk: PNGChunk) => {
            if(!(chunk instanceof PLTEChunk)) return chunk.toRaw();
            console.log("Editing palette")
            chunk.palette = palette;
            return chunk.toRaw()
        })
    }

}

// export class PNGpaletteTransform extends

