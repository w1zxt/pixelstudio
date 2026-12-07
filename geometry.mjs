export function dimensions(sourceWidth, sourceHeight, width, rotation=0) {
  if (![sourceWidth,sourceHeight,width].every(n=>Number.isFinite(n)&&n>0)) throw new Error('Invalid dimensions');
  width=Math.max(1,Math.min(4096,Math.round(width)));
  let height=Math.max(1,Math.round(width*sourceHeight/sourceWidth));
  if(height>4096){width=Math.max(1,Math.round(width*4096/height));height=4096;}
  const sideways=Math.abs(rotation%180)===90;
  return {width,height,outWidth:sideways?height:width,outHeight:sideways?width:height};
}
