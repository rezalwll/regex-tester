const supported=new Set(["d","g","i","m","s","u","v","y"]);export function normalizeFlags(flags){return[...new Set(flags)].filter((flag)=>supported.has(flag)).sort().join("");}
