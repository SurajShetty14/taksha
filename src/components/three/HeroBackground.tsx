'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Bloom, EffectComposer } from '@react-three/postprocessing'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

function FlowPlane() {
  const { viewport } = useThree()
  const mouseTarget = useRef(new THREE.Vector2(0.5, 0.5))
  const mouseSmooth = useRef(new THREE.Vector2(0.5, 0.5))
  const mousePrev = useRef(new THREE.Vector2(0.5, 0.5))
  const mouseVelocity = useRef(0)
  const mouseDir = useRef(new THREE.Vector2(0.0, 0.0))

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: false,
        uniforms: {
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(0.5, 0.5) },
          uMouseVelocity: { value: 0 },
          uMouseDir: { value: new THREE.Vector2(0.0, 0.0) },
          uResolution: { value: new THREE.Vector2(1, 1) },
          uMouseActive: { value: 0.0 },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec2 vUv;
          uniform float uTime;
          uniform vec2 uMouse;
          uniform float uMouseVelocity;
          uniform vec2 uMouseDir;
          uniform vec2 uResolution;
          uniform float uMouseActive;

          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
          }

          float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            vec2 u = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(hash(i + vec2(0.0,0.0)), hash(i + vec2(1.0,0.0)), u.x),
              mix(hash(i + vec2(0.0,1.0)), hash(i + vec2(1.0,1.0)), u.x),
              u.y
            );
          }

          float fbm(vec2 p) {
            float v = 0.0;
            float a = 0.5;
            mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
            for (int i = 0; i < 6; i++) {
              v += a * noise(p);
              p = m * p;
              a *= 0.5;
            }
            return v;
          }

          void main() {
            vec2 uv = vUv;
            vec2 centered = (uv - 0.5) * vec2(uResolution.x / uResolution.y, 1.0);
            float t = uTime * 0.10;

            // ─── AUTONOMOUS WIND SYSTEM ───────────────────────────────
            // Wind direction rotates slowly over time
            // Cycles through: right→left, top→bottom, diagonal, reverse
            float windAngle = t * 0.4;
            vec2 windDir = vec2(cos(windAngle), sin(windAngle * 0.7));

            // Secondary cross-wind for complexity
            float windAngle2 = t * 0.28 + 2.1;
            vec2 windDir2 = vec2(cos(windAngle2 * 1.3), sin(windAngle2));

            // Wind speed pulses slowly — calm then gusty
            float windSpeed = 0.5 + 0.5 * sin(t * 0.6 + 1.0);
            float windSpeed2 = 0.4 + 0.6 * sin(t * 0.45 + 3.0);

            // Autonomous smoke flows driven purely by wind
            vec2 ambientFlow1 = centered * 2.4 + windDir * t * 1.8 * windSpeed;
            vec2 ambientFlow2 = centered * 1.8 - windDir2 * t * 1.4 * windSpeed2;
            vec2 ambientFlow3 = centered * 3.1 + vec2(
              windDir.y * t * 1.2,
              -windDir.x * t * 1.0
            );

            float aN1 = fbm(ambientFlow1);
            float aN2 = fbm(ambientFlow2 + aN1 * 0.9);
            float aN3 = fbm(ambientFlow3 - aN2 * 0.8);

            // Ambient smoke shapes — soft and atmospheric
            float ambientSmoke  = smoothstep(0.28, 0.82, aN2 * aN1 + aN3 * 0.35);
            float ambientWisp   = smoothstep(0.18, 0.78, aN3);
            float ambientStreak = smoothstep(0.42, 0.88, aN1 * aN2);

            // Ambient intensity — restrained and cinematic
            float ambientPower = 0.075 + 0.035 * sin(t * 0.42);

            // ─── CURSOR TRAIL SYSTEM ──────────────────────────────────
            vec2 m = uMouse;
            vec2 md = uv - m;
            float dist = length(md);
            float distSoft = max(dist, 0.08);

            vec2 dir = normalize(uMouseDir + vec2(1e-5));
            float along = dot(md, dir);
            float perp = length(md - dir * along);
            float behind = smoothstep(0.55, -0.05, along);
            float trailWidth = exp(-perp * 6.6);
            float trailLength = exp(-max(along, 0.0) * 2.2) * behind;
            float energy = clamp(max(uMouseActive * 1.2, uMouseVelocity * 3.0), 0.0, 1.0);
            float speedBoost = smoothstep(0.06, 0.5, uMouseVelocity);
            float trail = trailWidth * trailLength * energy;

            float touchMask = exp(-dist * 13.5);
            float touchCore = exp(-dist * 24.0);
            float plume = exp(-dist * 5.2) * energy;

            vec2 radial = md / distSoft;
            vec2 drag = radial * (touchMask * 0.5 + trail * 0.85 + plume * 0.3);
            vec2 wobble = vec2(
              sin((uv.y + t * 2.0) * 18.0),
              cos((uv.x - t * 1.6) * 16.0)
            ) * (touchMask + trail + plume * 0.35) * 0.055 * (1.0 + uMouseVelocity * 0.45);

            // Cursor-driven flows
            vec2 flowA = centered * 3.0 + windDir * t * 0.6 + drag + wobble;
            vec2 flowB = centered * 2.5 - windDir2 * t * 0.5 + drag * 0.85;
            vec2 flowC = centered * 2.0 + windDir * t * 0.4 + drag * 0.6;

            float n1 = fbm(flowA);
            float n2 = fbm(flowB + n1 * 1.1);
            float n3 = fbm(flowC - n2 * 1.0);

            float smokeMask = smoothstep(0.3, 0.9, n2 * n1 + n3 * 0.4);
            float smokeBody = smoothstep(0.1, 0.85, n3);

            // ─── COLORS ───────────────────────────────────────────────
            vec3 base   = vec3(0.0, 0.0, 0.0);
            vec3 orange = vec3(1.0, 0.40, 0.0);
            vec3 purple = vec3(0.50, 0.34, 1.0);
            vec3 color  = base;

            // AMBIENT — always on, drifting autonomously
            // Orange flows right-to-left, purple flows top-to-bottom
            // Direction controlled by windAngle — changes every few seconds
            color += orange * ambientSmoke  * ambientPower * 0.70;
            color += purple * ambientWisp   * ambientPower * 0.66;
            color += orange * ambientStreak * ambientPower * 0.34;
            // Subtle cross-blend in overlap
            color += mix(orange, purple, 0.5) * ambientSmoke * ambientWisp * ambientPower * 0.16;

            // CURSOR — activates on movement, layered ON TOP of ambient
            float interactionMask = clamp(touchMask * 1.8 + trail * 1.6, 0.0, 1.0);

            color += orange * smokeMask * trail * (0.62 + speedBoost * 0.82);
            color += orange * touchMask * smokeMask * (0.08 + speedBoost * 0.50);
            color += purple * smokeBody * (1.0 - smokeMask) * trail * (0.58 + speedBoost * 0.62);
            color += purple * touchMask * smokeBody * (0.07 + speedBoost * 0.46);

            float blend = smoothstep(0.0, 1.0, n2 + trail * 0.5);
            vec3 blended = mix(orange, purple, blend);
            color += blended * trail * smokeMask * (0.40 + speedBoost * 0.56);
            color += orange * touchCore * (0.06 + speedBoost * 0.38);

            float fill = smoothstep(0.1, 0.9, n1 * 0.45 + n2 * 0.4 + n3 * 0.25);
            color += blended * interactionMask * fill * (0.06 + speedBoost * 0.22);

            // Vignette — dark edges, bright center
            float vignette = smoothstep(1.24, 0.08, length(centered));
            color *= vignette;

            // Filmic contrast curve for premium depth
            color = pow(max(color, vec3(0.0)), vec3(0.92));
            color = color / (color + vec3(1.05));

            gl_FragColor = vec4(color, 1.0);
          }
        `,
      }),
    []
  )

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseTarget.current.x = e.clientX / window.innerWidth
      mouseTarget.current.y = 1 - e.clientY / window.innerHeight
      material.uniforms.uMouseActive.value = 1.0
    }
    const onResize = () => {
      material.uniforms.uResolution.value.set(window.innerWidth, window.innerHeight)
    }
    onResize()
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', onResize)
    }
  }, [material])

  useFrame((_, delta) => {
    material.uniforms.uTime.value += delta

    mouseSmooth.current.lerp(mouseTarget.current, 0.085)
    const deltaMouse = mouseSmooth.current.clone().sub(mousePrev.current)
    const vel = deltaMouse.length() / Math.max(delta, 0.0001)
    if (deltaMouse.lengthSq() > 0.0000001) {
      mouseDir.current.copy(deltaMouse.normalize())
    }

    // Velocity builds fast, decays SLOWLY — smoke lingers
    mouseVelocity.current = THREE.MathUtils.lerp(
      mouseVelocity.current,
      Math.min(vel * 0.18, 1.0),
      0.18
    )

    // Active flag decays slowly — trail lingers 2-3 seconds
    material.uniforms.uMouseActive.value = THREE.MathUtils.lerp(
      material.uniforms.uMouseActive.value,
      0.0,
      0.012
    )

    // Velocity decays slowly too — trail fades gradually
    mouseVelocity.current = THREE.MathUtils.lerp(
      mouseVelocity.current,
      0.0,
      0.028
    )

    material.uniforms.uMouse.value.copy(mouseSmooth.current)
    material.uniforms.uMouseVelocity.value = mouseVelocity.current
    material.uniforms.uMouseDir.value.copy(mouseDir.current)
    mousePrev.current.copy(mouseSmooth.current)
  })

  return (
    <mesh material={material}>
      <planeGeometry args={[viewport.width * 1.2, viewport.height * 1.2]} />
    </mesh>
  )
}

export default function HeroBackground() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  if (isMobile) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0A0A0A]">
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 60% 40% at 20% 50%, rgba(255,107,0,0.18) 0%, transparent 70%),
              radial-gradient(ellipse 50% 35% at 80% 40%, rgba(123,94,255,0.14) 0%, transparent 70%)
            `,
            animation: 'ambientDrift 8s ease-in-out infinite alternate',
          }}
        />
        <style>{`
          @keyframes ambientDrift {
            0%   { opacity: 0.6; transform: translateX(0) translateY(0); }
            33%  { opacity: 1.0; transform: translateX(-3%) translateY(2%); }
            66%  { opacity: 0.7; transform: translateX(3%) translateY(-2%); }
            100% { opacity: 0.9; transform: translateX(-2%) translateY(3%); }
          }
        `}</style>
      </div>
    )
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#000000]">
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 1.1], fov: 52 }}>
        <FlowPlane />
        <EffectComposer multisampling={0}>
          <Bloom luminanceThreshold={0.26} luminanceSmoothing={0.2} intensity={0.12} mipmapBlur />
        </EffectComposer>
      </Canvas>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '180px 180px',
          opacity: 0.012,
          zIndex: 3,
        }}
      />
      <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#000000] to-transparent" />
    </div>
  )
}
