"use client"
import { useGLTF } from "@react-three/drei";
import {  ThreeElements } from "@react-three/fiber";


export default function F1Car(props: ThreeElements['group'] ){
    const { scene } = useGLTF('models/amf1.glb');
    return <primitive object={scene} {...props}/>;
}
