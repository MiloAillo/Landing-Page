import {Tube, useGLTF } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { interactionGroups, RapierRigidBody, RigidBody } from "@react-three/rapier";
import { useEffect, useRef, useState, type JSX } from "react";
import { CatmullRomCurve3, Mesh, MeshPhysicalMaterial, Quaternion, Vector3 } from "three";
import ConnectJoint from "../helper/ConnectJoint";
import ConnectJointComponent from "./ConnectJointComponent";

interface modelProps {
    glbPath: string
}

export default function Model({ glbPath }: modelProps): JSX.Element {
    const { nodes } = useGLTF(glbPath)

    const plasticMaterial = new MeshPhysicalMaterial({
        transmission: 1.0,
        roughness: 0.02,
        ior: 1.46,
        thickness: 0.05,
        clearcoat: 1.0,
        clearcoatRoughness: 0.0,
        transparent: true,
        opacity: 0.35,
    });

    useEffect(() => {
        if (nodes.wrap) {
            nodes.wrap.traverse((child) => {
                if ((child as Mesh).isMesh) {
                    (child as Mesh).material = plasticMaterial;
                }
            });
        }
    }, [nodes]);

    const [ mouseDebug, _setMouseDebug ] = useState<boolean>(false)
    const [ isDragging, setIsDragging ] = useState<boolean>(false)
    const [ dragAnchor, setDragAnchor ] = useState<[number, number, number]>([0, 0, 0])
    const isDraggingRef = useRef(false)
    const dragPlaneZ = useRef<number | null>(null)
    const activePointerId = useRef<number | null>(null)
    const { gl } = useThree()

    // for rope hanging
    const [ curve, setCurve ] = useState<any>()

    const count = 5
    const length = 1
    const CARD_DROP_HEIGHT = 7.5  // card starts above viewport and drops in on load
    const DROP_DURATION = 2

    const fixedRef = useRef<RapierRigidBody>(null)
    const dropProgress = useRef(0)
    const dropDone = useRef(false)
    const refs = Array.from({ length: count }, () => useRef<RapierRigidBody>(null))
    const cardRef = useRef<RapierRigidBody>(null)
    const mouseDebugRef = useRef<RapierRigidBody>(null)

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
                } catch {}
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

    // map each point for curve
    useFrame(() => {
        const points: Vector3[] = []

        // get fixed ball coor
        if (fixedRef.current) {
            const pos = fixedRef.current.translation()
            points.push(new Vector3(pos.x, pos.y, pos.z))
        }

        // get each chain body coor
        refs.forEach((ref) => {
            if (ref.current) {
                const pos = ref.current.translation()
                points.push(new Vector3(pos.x, pos.y, pos.z))
            }
        });

        // get id card coor
        if (cardRef.current) {
            const pos = cardRef.current.translation()
            points.push(new Vector3(pos.x, pos.y, pos.z))
        }

        setCurve(new CatmullRomCurve3(points, false, "centripetal"))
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
        
        const mousePos2D = new Vector3(state.pointer.x, state.pointer.y, 0.9)
        mousePos2D.unproject(state.camera)
        const direction = mousePos2D.sub(state.camera.position).normalize()
        const multiplier = (targetZ - state.camera.position.z) / direction.z
        const realMouse3D = state.camera.position.clone().add(direction.multiplyScalar(multiplier))

        mouseDebugRef.current.setNextKinematicTranslation(realMouse3D)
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
                {/* <mesh
                    onPointerDown={(e) => { e.stopPropagation(); setIsDragging(true) }}
                >
                    <boxGeometry args={[1, 1.5, 0.1]} />
                </mesh> */}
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
                        } catch {}

                        // Compute grab point in card's local space
                        if (cardRef.current && e.point) {
                            const cardPos = cardRef.current.translation()
                            const cardRot = cardRef.current.rotation()
                            
                            // Hit point in world space
                            const hitWorld = e.point.clone()
                            
                            // Transform to card's local space
                            const q = new Quaternion(cardRot.x, cardRot.y, cardRot.z, cardRot.w)
                            const invQ = q.clone().invert()
                            const localHit = hitWorld.clone().sub(new Vector3(cardPos.x, cardPos.y, cardPos.z))
                            localHit.applyQuaternion(invQ)
                            
                            setDragAnchor([localHit.x, localHit.y, localHit.z])
                            dragPlaneZ.current = hitWorld.z
                            if (mouseDebugRef.current) {
                                mouseDebugRef.current.setTranslation(hitWorld, true)
                                mouseDebugRef.current.setNextKinematicTranslation(hitWorld)
                            }
                        } else {
                            setDragAnchor([0, 0, 0])
                            dragPlaneZ.current = cardRef.current ? cardRef.current.translation().z : 0
                        }
                    }}
                >
                    <primitive object={nodes.id_paper} />
                    <primitive object={nodes.wrap} />
                </group>
            </RigidBody>

            { curve && 
                <Tube
                    args={[
                        curve,
                        64,
                        0.04,
                        8,
                        false
                    ]} 
                >
                    <meshStandardMaterial color={"black"} />
                </Tube>
            }

            {/* mouse simulation */}
            <RigidBody type="kinematicPosition" ref={mouseDebugRef} colliders={false}>
                <mesh visible={mouseDebug ? true : false}>
                    <sphereGeometry args={
                        [0.05]} />
                </mesh>
            </RigidBody>

            { cardRef && mouseDebugRef && isDragging &&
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