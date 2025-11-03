export function captureRows(match){return match.slice(1).map((value,index)=>({group:index+1,value:value??null,participated:value!==undefined}));}
