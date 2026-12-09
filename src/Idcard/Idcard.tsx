import { Environment, Lightformer, OrbitControls } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { Physics } from "@react-three/rapier";
import { useEffect, useLayoutEffect, useRef, useState, type JSX } from "react";
import type { PerspectiveCamera } from "three";
import Model from "./components/Model";

interface IdcardProps {
    // Optional explicit camera position. When omitted, the camera auto-frames
    // the card for the current canvas size.
    cameraPosition?: [number, number, number]
    className?: string
}

const FOV = 50

// Hanging assembly geometry, measured from public/idcard.glb.
// The card mesh is centred around x = 0.98 and, once hanging from the chain,
// around y = -6.6.
const CARD_CENTER_X = 0.98

// Camera framing for each layout.
const MOBILE_VIEW_HEIGHT = 11.2
const MOBILE_CENTER_Y = -9
const DESKTOP_VIEW_HEIGHT = 7.46
const DESKTOP_CENTER_Y = -7

// On desktop the card hangs over the empty 350px placeholder in the content
// row, whose centre sits 265px to the left of the row centre.
const DESKTOP_X_OFFSET_PX = 265

// Must match the layout breakpoint used by Page 1 / parallax.
const LAYOUT_BREAKPOINT = 800

function ResponsiveCamera({ cameraPosition }: { cameraPosition?: [number, number, number] }) {
    const { camera, size } = useThree()

    useLayoutEffect(() => {
        const isDesktop = size.width >= LAYOUT_BREAKPOINT
        const viewHeight = isDesktop ? DESKTOP_VIEW_HEIGHT : MOBILE_VIEW_HEIGHT
        const centerY = isDesktop ? DESKTOP_CENTER_Y : MOBILE_CENTER_Y

        // Translate the pixel offset into world units so the card stays over
        // the empty card slot regardless of the viewport height.
        const worldPerPixel = viewHeight / size.height
        const xShift = isDesktop ? DESKTOP_X_OFFSET_PX * worldPerPixel : 0

        const distance = viewHeight / (2 * Math.tan((FOV * Math.PI) / 360))

        // Explicit position wins; otherwise auto-frame for the canvas size.
        if (cameraPosition) {
            camera.position.set(cameraPosition[0], cameraPosition[1], cameraPosition[2])
        } else {
            camera.position.set(CARD_CENTER_X + xShift, centerY, distance)
        }
        camera.rotation.set(0, 0, 0)

        const perspective = camera as PerspectiveCamera
        perspective.fov = FOV
        perspective.updateProjectionMatrix()
    }, [camera, size.width, size.height, cameraPosition])

    return null
}

export default function Idcard({ cameraPosition, className }: IdcardProps): JSX.Element {
    const sectionRef = useRef<HTMLElement>(null)
    const [inView, setInView] = useState(true)

    useEffect(() => {
        const el = sectionRef.current
        if (!el) return
        const observer = new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { threshold: 0 }
        )
        observer.observe(el)
        return () => observer.disconnect()
    }, [])

    return (
        <section ref={sectionRef} className={className}>
            <Canvas dpr={[1, 1.5]} frameloop={inView ? "always" : "never"}>
                <ResponsiveCamera cameraPosition={cameraPosition} />

                {/* <OrbitControls /> */}

                <ambientLight intensity={1.2} />
                <Environment resolution={64} frames={1} environmentIntensity={1}>
                    <Lightformer intensity={0.5} position={[0, 4, 4]} scale={[10, 4, 1]} />
                    <Lightformer intensity={2} position={[-5, 0, 2]} rotation={[0, Math.PI / 2, 0]} scale={[8, 4, 1]} />
                    <Lightformer intensity={2} position={[5, 0, 2]} rotation={[0, -Math.PI / 2, 0]} scale={[8, 4, 1]} />
                    <Lightformer intensity={0.5} position={[0, -5, 2]} rotation={[-Math.PI / 2, 0, 0]} scale={[8, 8, 1]} />
                </Environment>

                <Physics paused={!inView} numSolverIterations={5} gravity={[0, -10, 0]}>
                    <Model glbPath="/idcard.glb" />
                </Physics>

            </Canvas>
        </section>
    )
}
