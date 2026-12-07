import { useSpringJoint } from "@react-three/rapier"

export default function ConnectJointComponent({bodyRef1, bodyRef2, anchor1, anchor2}: any) {
    // Spring joint: restLength, stiffness, damping
    // Softer than rope, prevents infinite impulse on release
    useSpringJoint(bodyRef1, bodyRef2, [
        anchor1,
        anchor2,
        0,      // restLength: keeps grab point glued to cursor
        200,    // stiffness: strong enough to follow cursor
        20,     // damping: dissipates velocity on release
    ])

    return null
}