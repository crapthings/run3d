import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { KeyboardControls, OrbitControls, StatsGl, useKeyboardControls } from '@react-three/drei'
import { Physics, RigidBody } from '@react-three/rapier'
import { Ecctrl } from 'ecctrl'
import { Vector3 } from 'three'

const keyboardMap = [
  { name: 'forward', keys: ['KeyW', 'ArrowUp'] },
  { name: 'backward', keys: ['KeyS', 'ArrowDown'] },
  { name: 'leftward', keys: ['KeyA', 'ArrowLeft'] },
  { name: 'rightward', keys: ['KeyD', 'ArrowRight'] },
  { name: 'jump', keys: ['Space'] },
  { name: 'run', keys: ['Shift'] }
]

const spawnPosition = [0, 1, 0]
const cubeColors = ['#bef264', '#65a30d', '#a3e635', '#65a30d', '#65a30d', '#bef264']
const beforeOrbitUpdatePriority = -2

function SpeedLines () {
  return (
    <group rotation-y={Math.atan2(4, 6)} position={[0, 0, 1.1]}>
      {[0.32, 0, -0.32].map((height, index) => (
        <mesh key={height} position={[-1.15 + index * 0.08, height, 0]} rotation-z={Math.PI / 2}>
          <capsuleGeometry args={[0.055, 0.65 - index * 0.15, 4, 8]} />
          <meshBasicMaterial color='#e2e8f0' />
        </mesh>
      ))}
    </group>
  )
}

function CharacterModel () {
  return (
    <group scale={0.4}>
      <mesh>
        <boxGeometry args={[1.8, 1.8, 1.8]} />
        {cubeColors.map((color, index) => (
          <meshBasicMaterial key={index} attach={`material-${index}`} color={color} />
        ))}
      </mesh>
      <SpeedLines />
    </group>
  )
}

function Player () {
  const player = useRef(null)
  const controls = useRef(null)
  const offset = useRef(new Vector3())
  const [, getKeys] = useKeyboardControls()

  useFrame(({ camera }) => {
    const body = player.current?.body
    const orbit = controls.current
    if (!body || !orbit) return

    player.current.setMovement(getKeys())

    const position = body.translation()
    if (position.y < -5) {
      const [x, y, z] = spawnPosition
      body.setTranslation({ x, y, z }, true)
      body.setLinvel({ x: 0, y: 0, z: 0 }, true)
    }

    offset.current.copy(body.translation()).sub(orbit.target)
    camera.position.add(offset.current)
    orbit.target.add(offset.current)
  }, beforeOrbitUpdatePriority)

  return (
    <>
      <Ecctrl ref={player} position={spawnPosition} capsuleHalfHeight={0.15} capsuleRadius={0.4} enableToggleRun={false}>
        <CharacterModel />
      </Ecctrl>
      <OrbitControls ref={controls} makeDefault target={spawnPosition} enablePan={false} minDistance={2} maxDistance={10} maxPolarAngle={Math.PI * 0.48} />
    </>
  )
}

export function Scene () {
  return (
    <Canvas camera={{ position: [3, 2.8, 4.5], fov: 42 }} dpr={[1, 2]}>
      <color attach='background' args={['#0f172a']} />
      <fog attach='fog' args={['#0f172a', 11, 27]} />
      {import.meta.env.DEV && (
        <StatsGl trackGPU className='fixed top-0 right-0 z-20 flex [&>canvas:first-child]:hidden' />
      )}
      <Suspense fallback={null}>
        <Physics>
          <RigidBody type='fixed' position={[0, -0.25, 0]}>
            <mesh>
              <boxGeometry args={[24, 0.5, 24]} />
              <meshBasicMaterial color='#172339' />
            </mesh>
          </RigidBody>
          <gridHelper args={[24, 24, '#3a506a', '#293b52']} position-y={0.002} />
          <KeyboardControls map={keyboardMap}>
            <Player />
          </KeyboardControls>
        </Physics>
      </Suspense>
    </Canvas>
  )
}
