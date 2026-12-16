// The same near-black is used for the sky, chassis recesses, gears and hat band.
module.exports=(x,y)=>{
 if(y===44&&x>=51&&x<=61)return true
 if(y===16&&x>=59&&x<=65)return true
 if(y>=23&&y<=33&&x>=10&&x<=16)return true
 if(y>=21&&y<=28&&x>=13&&x<=16)return true
 if(y===34&&x>=15&&x<=20)return true
 if(y>=34&&y<=40&&x>=19&&x<=24)return true
 if(y>=41&&y<=46&&x>=18&&x<=23)return true
 if(y===46&&x===16)return true
 if(y>=47&&y<=48&&x>=15&&x<=20)return true
 if(y>=42&&y<=45&&(x===8||x===9))return true
 if(y>=35&&y<=38&&x===16)return true
 return false
}
