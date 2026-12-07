
// 3byte colors only rn
export function encodeColor(color: string): [number, number, number] | undefined{
    if(color[0] == '#') color = color.slice(1, color.length);

    if(color.length != 6) return undefined;

    const r = parseInt(color.slice(0,2), 16)
    const g = parseInt(color.slice(2,4), 16)
    const b = parseInt(color.slice(4,6), 16)

    return [r,g,b]
}