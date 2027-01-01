// Refract a small area of the original image while the pointer moves.
// The image stays in the document for accessibility and context loss.
const vertex = `
attribute vec2 position;
varying vec2 uv;
void main(){
 uv = vec2(position.x, -position.y) * .5 + .5;
 gl_Position=vec4(position,0.,1.);
}`
const fragment = `
precision mediump float;
varying vec2 uv;
uniform sampler2D photo;
uniform vec2 focus;
uniform float force;
void main(){
 vec2 delta=uv-focus;
 float d=length(delta*vec2(1.78,1.));
 float weight=1.-smoothstep(.0,.46,d);
 vec2 bend=delta*weight*force*(.17+.055*cos(24.*d));
 gl_FragColor=texture2D(photo,uv-bend);
}`

function createRenderer(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false })
  if (!gl) return
  const program = gl.createProgram()
  if (!program) return
  for (const [type, src] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)
    if (!shader) {
      gl.deleteProgram(program)
      return
    }
    gl.shaderSource(shader, src)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return
  }
  canvas.width = image.naturalWidth
  canvas.height = image.naturalHeight
  gl.viewport(0, 0, canvas.width, canvas.height)
  gl.useProgram(program)
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const position = gl.getAttribLocation(program, 'position')
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  for (const axis of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
    gl.texParameteri(gl.TEXTURE_2D, axis, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
  const focus = gl.getUniformLocation(program, 'focus')
  const force = gl.getUniformLocation(program, 'force')
  return {
    draw(x: number, y: number, strength: number) {
      gl.uniform2f(focus, x, y)
      gl.uniform1f(force, strength)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    dispose() {
      gl.deleteTexture(texture)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    },
  }
}

export function liquidLens(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  let renderer: ReturnType<typeof createRenderer>
  let frame = 0,
    strength = 0,
    x = 0.5,
    y = 0.5,
    disabled = false
  const stop = () => {
    cancelAnimationFrame(frame)
    frame = 0
    canvas.style.opacity = '0'
    strength = 0
  }
  const lost = () => {
    stop()
    disabled = true
  }
  const animate = () => {
    if (strength < 0.01) {
      stop()
      return
    }
    renderer?.draw(x, y, strength)
    canvas.style.opacity = String(Math.min(1, strength * 4))
    strength *= 0.915
    frame = requestAnimationFrame(animate)
  }
  const move = (event: PointerEvent) => {
    if (disabled || !image.naturalWidth) return
    renderer ??= createRenderer(canvas, image)
    if (!renderer) {
      disabled = true
      return
    }
    const bounds = image.getBoundingClientRect()
    x = (event.clientX - bounds.x) / bounds.width
    y = (event.clientY - bounds.y) / bounds.height
    strength = Math.min(1, strength + 0.16)
    if (!frame) frame = requestAnimationFrame(animate)
  }
  const refresh = () => {
    stop()
    renderer?.dispose()
    renderer = undefined
  }
  image.addEventListener('load', refresh)
  image.addEventListener('pointermove', move)
  canvas.addEventListener('webglcontextlost', lost)
  return () => {
    stop()
    image.removeEventListener('load', refresh)
    image.removeEventListener('pointermove', move)
    canvas.removeEventListener('webglcontextlost', lost)
    renderer?.dispose()
  }
}
