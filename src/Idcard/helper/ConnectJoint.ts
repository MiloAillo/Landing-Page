import { useRevoluteJoint, type RapierRigidBody } from "@react-three/rapier";
import type { RefObject } from "react";

export default function ConnectJoint(
    bodyRef1: RefObject<RapierRigidBody | null>,
    bodyRef2: RefObject<RapierRigidBody | null>,
    anchor1: [number, number, number],
    anchor2: [number, number, number]
) {
    useRevoluteJoint(bodyRef1 as RefObject<RapierRigidBody>, bodyRef2 as RefObject<RapierRigidBody>, [
        anchor1,
        anchor2,
        [0, 0, 1]
    ])
}