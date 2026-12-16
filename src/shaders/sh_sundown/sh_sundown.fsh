// The same world-space grid drives the sky in the hangar and on the deck.
varying vec2 v_pixel;
uniform float u_time;
uniform float u_offset;
float hash(vec2 p) {
    vec3 r = fract(vec3(p.xyx) * vec3(0.1031,0.1030,0.0973));
    r += dot(r,r.yzx + 33.33);
    return fract((r.x + r.y) * r.z);
}
void main() {
    vec2 p = floor(v_pixel);
    float y = p.y;
    float x = p.x - 397.0 + u_offset;
    vec3 sky = mix(vec3(0.067,0.058,0.219),vec3(0.395,0.219,0.558),smoothstep(-12.0,94.0,y));
    sky = mix(sky,vec3(0.98,0.363,0.444),smoothstep(63.0,160.0,y));
    sky = mix(sky,vec3(1.0,0.680,0.372),smoothstep(144.0,211.0,y));
    if (y < 110.0) {
        vec2 star = vec2(x,y);
        float luma = hash(star);
        float twinkle = 0.55 + 0.38 * sin(luma*8750.0 + u_time*2.25);
        sky += step(0.996,luma) * (1.0-smoothstep(38.0,112.0,y)) * twinkle * vec3(0.78,0.93,1.0);
    }
    vec2 delta = vec2(x,y-126.0);
    float radius = length(delta);
    float g = max(0.0,radius-48.0);
    sky += vec3(0.52,0.219,0.046) * (0.57*exp(-g*0.017)+0.43*exp(-g*0.092));
    // Successively wider slots leave the lower limb of the sun striped.
    float gap = floor(max(0.0,y-117.0)*0.066);
    if (radius < 49.0 && mod(y-120.0,8.0) >= gap) {
        sky = mix(vec3(1.0,1.0,0.817),vec3(1.0,0.639,0.244),smoothstep(88.0,177.0,y));
    }
    if (y >= 213.0) {
        float row = y-213.0;
        float depth = min(1.0,row/80.0);
        float r = hash(vec2(row,23.0));
        float drift = u_time*(3.0+r*5.0);
        float ripples = hash(vec2(floor((x + drift*sign(r-0.5))/(5.0 + 12.0*r)),row));
        float gleam = max(0.0,1.0-abs(x+(r-0.5)*46.0)/(54.0 + row*0.7));
        sky = mix(vec3(0.64,0.35,0.54),vec3(0.085,0.096,0.26),sqrt(depth));
        sky += vec3(0.128,0.074,0.14) * (r + ripples - 1.0);
        sky += vec3(0.43,0.14,0.02)*gleam;
        float streak = step(0.91-gleam*0.49,ripples);
        sky = mix(sky,mix(vec3(0.794,0.51,0.72),vec3(1.0,0.892,0.48),gleam),
                  streak*(0.24+gleam*0.71)*(1.0-depth));
    }
    float dither = mod(p.x+p.y,2.0)*0.4;
    gl_FragColor = vec4(floor(min(sky,vec3(1.0))*63.0+dither)/63.0,1.0);
}
