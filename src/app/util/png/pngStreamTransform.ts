import { Type } from "@angular/core";
import { chunkCode, IEND, PNG_SIGNATURE, PNGChunkComponent } from "./pngUtil";
import { joinBits, swap32 } from "../util";
import { PLTEChunk, PNGChunk } from "./pngChunks";
import { Signature } from "typescript";

export class PNGParser {

    private signed = false;
    
    private chunkInProcess: Uint8Array = new Uint8Array(0);
    private chunkReadState: PNGChunkComponent = PNGChunkComponent.LENGTH;

    private expectedLength = 0
    private type: number

    constructor(protected chunkProcessor: (chunk: PNGChunk | Uint8Array) => void){
        
    }


    addBytes(array: Uint8Array){

        const temp = new Uint8Array(this.chunkInProcess.length + array.length)
        temp.set(this.chunkInProcess)
        temp.set(array, this.chunkInProcess.length)
        this.chunkInProcess = temp

        this.tryStepChunkState()
        
    }

    private tryStepChunkState(){
        if(!this.signed){
            if(this.chunkInProcess.byteLength < 8) return;

            if(!this.chunkInProcess.every((v,i) => v ==  PNG_SIGNATURE[i])) throw TypeError('This stream is not a png')
            this.signed = true
            this.chunkProcessor(this.chunkInProcess)
            this.chunkInProcess = new Uint8Array(0);
            return
        }

        switch(this.chunkReadState){
            case PNGChunkComponent.LENGTH:
                if(this.chunkInProcess.length == 4){
                    this.expectedLength = swap32(joinBits(8, ...this.chunkInProcess))
                    this.chunkReadState += 1
                }
                break;
            case PNGChunkComponent.TYPE:
                if(this.chunkInProcess.length == 8){
                    this.type = joinBits(8, ...this.chunkInProcess.slice(4,8))
                    this.chunkReadState += 1
                }
                break;
            case PNGChunkComponent.DATA:
                if(this.chunkInProcess.length == this.expectedLength + 8){
                    this.chunkReadState += 1
                }
                break;
            case PNGChunkComponent.CRC:
                if(this.chunkInProcess.length == this.expectedLength + 12){
                    this.chunkReadState = 0
                    this.handleChunk()
                }
        }
    }

    handleChunk(){
        this.chunkProcessor(PNGChunk.fromRaw(this.chunkInProcess))
        this.chunkInProcess = new Uint8Array(0);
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
            controller.enqueue(this.chunkProcessor(chunk))
        })

        this.processor.addBytes(chunk)        
    }
}

export class PNGStreamPaletteTransform extends PNGStreamTransform {

    constructor(palette : string[]){

        super((chunk: PNGChunk) => {
            if(!(chunk instanceof PLTEChunk)) return chunk.toRaw();

            chunk.palette = palette;
            return chunk.toRaw()
        })
    }

}

// export class PNGpaletteTransform extends

