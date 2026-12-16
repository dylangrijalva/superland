varying vec2 v_uv;
varying vec2 v_pixel;
varying vec4 v_color;
// Texel size and the animated scan center in world coordinates.
uniform vec4 u_grid;
uniform vec4 u_light;
void main() {
    vec4 base = texture2D(gm_BaseTexture,v_uv);
    float top = texture2D(gm_BaseTexture, v_uv - vec2(0.0,u_grid.y)).a;
    float side = texture2D(gm_BaseTexture, v_uv - vec2(u_grid.x,0.0)).a;
    float rim = 1.0-min(top,side);
    float band = abs(u_grid.z - floor(v_pixel.y + v_pixel.x*0.33));
    float scan = 1.0-smoothstep(0.0,10.0,band);
    vec3 warm = vec3(1.0,0.61,0.36);
    vec3 light = mix(warm,u_light.rgb,u_light.a);
    vec3 col = base.rgb + light*(rim*(0.28+0.48*u_light.a) + scan*(0.12+0.28*u_light.a));
    col = mix(col,vec3(1.0,0.94,0.86),u_grid.w);
    gl_FragColor = v_color*vec4(col,base.a);
}
