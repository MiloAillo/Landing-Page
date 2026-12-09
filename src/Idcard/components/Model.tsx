import { useGLTF } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { interactionGroups, RapierRigidBody, RigidBody } from "@react-three/rapier";
import { useEffect, useRef, useState, type JSX } from "react";
import { CatmullRomCurve3, Mesh, MeshPhysicalMaterial, Quaternion, TubeGeometry, Vector3 } from "three";
import ConnectJoint from "../helper/ConnectJoint";
import ConnectJointComponent from "./ConnectJointComponent";

interface modelProps {
    glbPath: string
}

const plasticMaterial = new MeshPhysicalMaterial({
    roughness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.0,
    transparent: true,
    opacity: 0.27,
    depthWrite: false,
    
});

const _mousePos2D = new Vector3()
const _direction = new Vector3()
const _realMouse3D = new Vector3()
const _cardPos = new Vector3()
const _localHit = new Vector3()
const _quat = new Quaternion()
const _invQuat = new Quaternion()

export default function Model({ glbPath }: modelProps): JSX.Element {
    const { nodes } = useGLTF(glbPath)

    useEffect(() => {
        if (nodes.wrap) {
            nodes.wrap.traverse((child) => {
                if ((child as Mesh).isMesh) {
                    (child as Mesh).material = plasticMaterial;
                }
            });
        }
    }, [nodes]);

    const [ isDragging, setIsDragging ] = useState<boolean>(false)
    const [ dragAnchor, setDragAnchor ] = useState<[number, number, number]>([0, 0, 0])
    const isDraggingRef = useRef(false)
    const dragPlaneZ = useRef<number | null>(null)
    const activePointerId = useRef<number | null>(null)
    const { gl } = useThree()

    const length = 1
    const CARD_DROP_HEIGHT = 7.5  // card starts above viewport and drops in on load
    const DROP_DURATION = 2

    const fixedRef = useRef<RapierRigidBody>(null)
    const dropProgress = useRef(0)
    const dropDone = useRef(false)
    const r0 = useRef<RapierRigidBody>(null)
    const r1 = useRef<RapierRigidBody>(null)
    const r2 = useRef<RapierRigidBody>(null)
    const r3 = useRef<RapierRigidBody>(null)
    const r4 = useRef<RapierRigidBody>(null)
    const refs = [r0, r1, r2, r3, r4]
    const cardRef = useRef<RapierRigidBody>(null)
    const mouseDebugRef = useRef<RapierRigidBody>(null)

    const tubeMeshRef = useRef<Mesh>(null)
    const ropePointsRef = useRef<Vector3[]>(Array.from({ length: 7 }, () => new Vector3()))
    const ropeCurveRef = useRef<CatmullRomCurve3 | null>(null)
    const prevCoordsRef = useRef<Float32Array>(new Float32Array(21))
    const hasRopeGeoRef = useRef(false)

    useEffect(() => {
        const tubeMesh = tubeMeshRef.current
        return () => {
            tubeMesh?.geometry?.dispose()
        }
    }, [])

    useEffect(() => {
        const canvas = gl.domElement

        const stopDragging = () => {
            isDraggingRef.current = false
            setIsDragging(false)
            canvas.style.touchAction = ""
            if (activePointerId.current !== null) {
                try {
                    if (canvas.hasPointerCapture(activePointerId.current)) {
                        canvas.releasePointerCapture(activePointerId.current)
                    }
                } catch {
                    // Pointer capture may already be released on cancel/unmount
                }
                activePointerId.current = null
            }
        }

        // Only block native scroll / pull-to-refresh while actively dragging the card
        const blockTouch = (e: TouchEvent) => {
            if (isDraggingRef.current) {
                e.preventDefault()
            }
        }

        canvas.addEventListener("touchstart", blockTouch, { passive: false })
        canvas.addEventListener("touchmove", blockTouch, { passive: false })
        window.addEventListener("pointerup", stopDragging)
        window.addEventListener("pointercancel", stopDragging)
        window.addEventListener("touchend", stopDragging)
        window.addEventListener("touchcancel", stopDragging)

        return () => {
            canvas.style.touchAction = ""
            canvas.removeEventListener("touchstart", blockTouch)
            canvas.removeEventListener("touchmove", blockTouch)
            window.removeEventListener("pointerup", stopDragging)
            window.removeEventListener("pointercancel", stopDragging)
            window.removeEventListener("touchend", stopDragging)
            window.removeEventListener("touchcancel", stopDragging)
        }
    }, [gl])

    // Update rope mesh geometry directly without React re-renders; guard until all bodies mount
    useFrame(() => {
        const tube = tubeMeshRef.current
        if (!tube) return

        const bodies = [
            fixedRef.current,
            r0.current, r1.current, r2.current, r3.current, r4.current,
            cardRef.current,
        ]
        if (bodies.some((b) => !b)) return

        const pts = ropePointsRef.current
        const prev = prevCoordsRef.current
        let moved = !hasRopeGeoRef.current

        for (let i = 0; i < bodies.length; i++) {
            const pos = bodies[i]!.translation()
            pts[i].set(pos.x, pos.y, pos.z)
            const idx = i * 3
            if (
                Math.abs(pos.x - prev[idx]) > 1e-4 ||
                Math.abs(pos.y - prev[idx + 1]) > 1e-4 ||
                Math.abs(pos.z - prev[idx + 2]) > 1e-4
            ) {
                prev[idx] = pos.x
                prev[idx + 1] = pos.y
                prev[idx + 2] = pos.z
                moved = true
            }
        }

        if (moved) {
            if (!ropeCurveRef.current) {
                ropeCurveRef.current = new CatmullRomCurve3(pts, false, "centripetal")
            }
            const oldGeo = tube.geometry
            tube.geometry = new TubeGeometry(ropeCurveRef.current, 48, 0.04, 8, false)
            oldGeo?.dispose()
            if (!hasRopeGeoRef.current) {
                tube.visible = true
                hasRopeGeoRef.current = true
            }
        }
    })

    // intro drop + cursor simulation
    useFrame((state, delta) => {
        if (!dropDone.current && fixedRef.current) {
            dropProgress.current = Math.min(1, dropProgress.current + Math.min(delta, 0.05) / DROP_DURATION)
            const eased = 1 - Math.pow(1 - dropProgress.current, 3)
            const y = CARD_DROP_HEIGHT * (1 - eased)
            fixedRef.current.setNextKinematicTranslation({ x: 0, y, z: 0 })
            if (dropProgress.current >= 1) {
                dropDone.current = true
            }
        }

        if (!mouseDebugRef.current || !isDraggingRef.current) return

        // Project pointer onto the drag plane (z = card's z at grab time)
        const targetZ = dragPlaneZ.current ?? (cardRef.current ? cardRef.current.translation().z : 0)

        _mousePos2D.set(state.pointer.x, state.pointer.y, 0.9).unproject(state.camera)
        _direction.copy(_mousePos2D).sub(state.camera.position).normalize()
        const multiplier = (targetZ - state.camera.position.z) / _direction.z
        _realMouse3D.copy(state.camera.position).addScaledVector(_direction, multiplier)

        mouseDebugRef.current.setNextKinematicTranslation(_realMouse3D)
    })

    return (
        <>
            <RigidBody type="kinematicPosition" ref={fixedRef} position={[0, CARD_DROP_HEIGHT, 0]} colliders={false}>
                <mesh>
                    <sphereGeometry args={[0.028]} />
                    <meshStandardMaterial color={"black"} />
                </mesh>
            </RigidBody>

            {refs.map((ref, i) => {
                const parentRef = i === 0 ? null : refs[i - 1]

                if (parentRef) ConnectJoint(parentRef, ref, [0, -(length / 2), 0], [0, (length / 2), 0])
                else ConnectJoint(fixedRef, ref, [0, 0, 0], [0, (length /2), 0])

                if (i == refs.length - 1) ConnectJoint(refs[refs.length - 1], cardRef, [0, -(length / 2), 0], [0, 0, 0])

                const yPosition = CARD_DROP_HEIGHT - (length / 2) - (length * i)

                return (
                <RigidBody 
                    key={`chain-${i}`} 
                    ref={ref} 
                    colliders="cuboid" 
                    position={[0, yPosition, 0]}
                    collisionGroups={interactionGroups([0], [1])}
                    includeInvisible
                    density={5}
                    linearDamping={0.5}
                    angularDamping={2}
                >
                    <mesh visible={false}>
                        <boxGeometry args={[0.1, length, 0.1]} />
                    </mesh>
                </RigidBody>
                )
            })}

            {/* card hanging - starts above and drops in */}
            <RigidBody 
                ref={cardRef} 
                position={[0, -(refs.length * length) + CARD_DROP_HEIGHT, 0]} 
                rotation={[0, 0, 0.14]}
                collisionGroups={interactionGroups([0], [1])}
                linearDamping={0.5}
                angularDamping={3}
            >
                <group
                    onPointerDown={(e) => {
                        e.stopPropagation()
                        isDraggingRef.current = true
                        setIsDragging(true)
                        activePointerId.current = e.pointerId
                        const canvas = gl.domElement
                        canvas.style.touchAction = "none"
                        try {
                            if (!canvas.hasPointerCapture(e.pointerId)) {
                                canvas.setPointerCapture(e.pointerId)
                            }
                        } catch {
                            // Ignore synthetic/non-pointer events without capture support
                        }

                        // Compute grab point in card's local space
                        if (cardRef.current && e.point) {
                            const cardPos = cardRef.current.translation()
                            const cardRot = cardRef.current.rotation()

                            _quat.set(cardRot.x, cardRot.y, cardRot.z, cardRot.w)
                            _invQuat.copy(_quat).invert()
                            _cardPos.set(cardPos.x, cardPos.y, cardPos.z)
                            _localHit.copy(e.point).sub(_cardPos).applyQuaternion(_invQuat)

                            setDragAnchor([_localHit.x, _localHit.y, _localHit.z])
                            dragPlaneZ.current = e.point.z
                            if (mouseDebugRef.current) {
                                mouseDebugRef.current.setTranslation(e.point, true)
                                mouseDebugRef.current.setNextKinematicTranslation(e.point)
                            }
                        } else {
                            setDragAnchor([0, 0, 0])
                            dragPlaneZ.current = cardRef.current ? cardRef.current.translation().z : 0
                        }
                    }}
                >
                    <primitive object={nodes.id_paper} />
                    <primitive object={nodes.wrap} />
                    <group position={[0, 0, 0.05]}>
                        <primitive object={nodes.fishbone} />
                    </group>
                    <group position={[0, 0, 0]}>
                        <primitive object={nodes.sunflower} />
                    </group>
                    <group position={[0, 0, 0]}>
                        <primitive object={nodes.bunny} />
                    </group>
                </group>
            </RigidBody>

            <mesh ref={tubeMeshRef} visible={false}>
                <meshStandardMaterial color={"black"} />
            </mesh>

            {/* mouse simulation */}
            <RigidBody type="kinematicPosition" ref={mouseDebugRef} colliders={false} />

            { isDragging &&
            <ConnectJointComponent
                    bodyRef1={cardRef} 
                    bodyRef2={mouseDebugRef} 
                    anchor1={dragAnchor} 
                    anchor2={[0,0,0]}
                />
            }
        </>
    )
}