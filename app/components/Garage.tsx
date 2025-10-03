"use client";

import { useGLTF } from "@react-three/drei";
import {  ThreeElements } from "@react-three/fiber";

export default function Garage(props: ThreeElements['group']){
    
    const { scene } = useGLTF('models/f1_garage2.glb');
    return  <primitive object={scene} {...props}/>;

}
