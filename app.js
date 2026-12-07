import {dimensions} from './geometry.mjs';
const $=id=>document.getElementById(id);
let image=null,rotation=0,loadId=0;
function render(){
  if(!image)return;
  try{
    const d=dimensions(image.width,image.height,Number($('width').value),rotation);
    const c=$('canvas');c.width=d.outWidth;c.height=d.outHeight;
    const ctx=c.getContext('2d');ctx.translate(c.width/2,c.height/2);ctx.rotate(rotation*Math.PI/180);
    ctx.filter=['brightness','contrast','saturation'].map(k=>(k==='saturation'?'saturate':k)+'('+Number($(k).value)+'%)').join(' ');
    ctx.drawImage(image,-d.width/2,-d.height/2,d.width,d.height);
    $('status').textContent=c.width+' × '+c.height+' px';$('export').disabled=false;
  }catch(e){$('status').textContent=e.message;$('export').disabled=true}
}
$('file').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  const token=++loadId;
  if(file.size>20*1024*1024){$('status').textContent='Maximum 20 MB';return}
  try{
    const next=await createImageBitmap(file);
    if(token!==loadId){next.close();return}
    if(next.width*next.height>40_000_000){next.close();throw Error('Image exceeds 40 megapixels')}
    image?.close();image=next;$('width').value=Math.min(4096,image.width);rotation=0;render();
  }catch(e){$('status').textContent=e.message}
};
for(const key of ['width','brightness','contrast','saturation'])$(key).oninput=render;
$('rotate').onclick=()=>{rotation=(rotation+90)%360;render()};
$('reset').onclick=()=>{if(!image)return;rotation=0;$('width').value=Math.min(4096,image.width);for(const k of ['brightness','contrast','saturation'])$(k).value=100;render()};
$('export').onclick=()=>{const format=$('format').value;$('canvas').toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='pixelstudio.'+(format==='image/png'?'png':'jpg');a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)},format,.92)};
