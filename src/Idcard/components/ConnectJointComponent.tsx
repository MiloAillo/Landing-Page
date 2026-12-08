import { useSpringJoint, type RapierRigidBody } from "@react-three/rapier"
import type { RefObject } from "react"

interface ConnectJointProps {
    bodyRef1: RefObject<RapierRigidBody | null>
    bodyRef2: RefObject<RapierRigidBody | null>
    anchor1: [number, number, number]
    anchor2: [number, number, number]
}

export default function ConnectJointComponent({ bodyRef1, bodyRef2, anchor1, anchor2 }: ConnectJointProps) {
    // Spring joint: restLength, stiffness, damping
    // Softer than rope, prevents infinite impulse on release
    useSpringJoint(bodyRef1 as RefObject<RapierRigidBody>, bodyRef2 as RefObject<RapierRigidBody>, [
        anchor1,
        anchor2,
        0,      // restLength: keeps grab point glued to cursor
        200,    // stiffness: strong enough to follow cursor
        20,     // damping: dissipates velocity on release
    ])

    return null
}