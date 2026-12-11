
export function pickRandom<T>(arr: T[], rng: () => number = Math.random): T{
    const i = Math.floor(arr.length*rng())
    return arr[i]
}

export function worldWideURL(url: string){
    if(url[0] == "/")
        url = new URL(url, window.location.origin).href
    return url;
}

export function insertSorted<T>(x: T, arr: T[], metric: (a: T, b:T) => number)
{
    if(arr.length===0)
    {
        arr[0] = x;
        return;
    }

    let i = 0;
    for(; i<arr.length; i++)
    {
        if(metric(x, arr[i])<0)break;
    }

    arr.splice(i,0, x)
}

// returns index of the most extreme element, whatever that means. metric is a function that returns the difference between two elements, positive if a>b
export function extreme<T>(arr: T[], metric: (a:T,b:T)=>number){
    if(arr.length <= 0) throw 'length must be > 0'

    let extreme = 0;
    for(let i=1; i<arr.length; i++){
        const a = arr[extreme],
            b = arr[i]
        if(metric(a, b)>=0) continue

        extreme = i
    }

    return extreme
}

// press numbers of bitlength into one number
export function joinBits(bitlen = 8, ...numbers: number[]){
    let sum = 0;
    numbers.forEach((b,i) => {
        sum += (b << i*bitlen)
    })
    return sum
}
export function splitBits(number: number, length: number, bitlen = 8): number []{
    const out = [];
    // console.log('code: ', code)
    for(let i = 0 ; i < length ; i++){
        const n = number & Math.pow(2, bitlen)
        number >>= bitlen
        out.push(n)
    }

    return out
}

export function swap32(val: number) {
    return ((val & 0xFF) << 24)
           | ((val & 0xFF00) << 8)
           | ((val >> 8) & 0xFF00)
           | ((val >> 24) & 0xFF);
}

export type Social = "Lospec" | "Pixel Joint" | "Bluesky" | "Twitter" | "Tumblr" | "Kofi" | "Website"
export type Socials = {[K in Social]?: string}

export interface Friend{
    name: string
    title?: string
    socials: Socials
    portrait?: string
    website?: string
}
export interface LinkButton{
    imgSrc: string
    link: string
    title?: string
}