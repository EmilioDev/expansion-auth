
export function ConcatenateStrings(strings: string[]): string {
    if(!strings || strings.length === 0) {
        return "";
    }

    return "".concat(...strings);
}