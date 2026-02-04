import { useState, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';

// Removed CameraDrift - rotation now handled by AnimatedStars

const AnimatedStars = ({ isWarping }) => {
    const starsRef = useRef(null);
    const targetSpeed = useRef(0);

    useFrame((_, delta) => {
        if (starsRef.current) {
            if (isWarping) {
                // Warp speed rotation
                const desiredSpeed = 50;
                targetSpeed.current = THREE.MathUtils.lerp(targetSpeed.current, desiredSpeed, delta * 2);
                starsRef.current.rotation.z += delta * targetSpeed.current;
                starsRef.current.rotation.x += delta * targetSpeed.current * 0.5;
            } else {
                // Subtle continuous rotation
                starsRef.current.rotation.z += delta * 0.02;
                starsRef.current.rotation.x += delta * 0.01;
            }
        }
    });


    return (
        <Stars
            ref={starsRef}
            radius={100}
            depth={50}
            count={5000}
            factor={4}
            saturation={0}
            fade
            speed={isWarping ? 5 : 0.5}
        />
    );
};

const SciFiBackground = ({ children }) => {
    const [phase, setPhase] = useState('warp');

    useEffect(() => {
        const warpTimer = setTimeout(() => setPhase('flash'), 500);
        return () => clearTimeout(warpTimer);
    }, []);

    useEffect(() => {
        if (phase === 'flash') {
            const flashTimer = setTimeout(() => setPhase('hover'), 150);
            return () => clearTimeout(flashTimer);
        }
    }, [phase]);

    return (
        <div className="sci-fi-container">
            <Canvas
                camera={{ position: [0, 2, 10], fov: 60 }}
                style={{ position: 'absolute', inset: 0 }}
            >
                <ambientLight intensity={0.1} />
                <directionalLight position={[5, 5, 5]} intensity={0.3} color="#a0c4ff" />
                <AnimatedStars
                    isWarping={phase === 'warp'}
                />
                <fog attach="fog" args={['#0a0e1a', 10, 100]} />
            </Canvas>

            {children && <div className="content-layer">{children}</div>}

            <style>{`
                    .sci-fi-container {
                    position: absolute;
                    inset: 0;
                    overflow: hidden;
                    background: linear-gradient(180deg, hsla(0, 0%, 0%, 1.00) 0%, hsla(0, 0%, 0%, 1.00) 50%, hsla(0, 0%, 0%, 1.00) 100%);
                    }

                    .ambient-particles {
                    position: absolute;
                    inset: 0;
                    pointer-events: none;
                    z-index: 1;
                    }

                    .particle {
                    position: absolute;
                    width: 4px;
                    height: 4px;
                    background: hsl(190 100% 70%);
                    border-radius: 50%;
                    animation: float 4s ease-in-out infinite;
                    box-shadow: 0 0 12px hsl(190 100% 50%), 0 0 24px hsl(190 100% 40%);
                    }

                    @keyframes float {
                    0%, 100% {
                        transform: translateY(0) scale(1);
                        opacity: 0.3;
                    }
                    50% {
                        transform: translateY(-30px) scale(1.3);
                        opacity: 0.9;
                    }
                    }

                    /* Mobile: Subtle sparks */
                    @media (max-width: 767px) {
                        .particle {
                            width: 2px;
                            height: 2px;
                            background: hsl(190 80% 60%);
                            box-shadow: 0 0 6px hsl(190 80% 40%), 0 0 10px hsl(190 60% 30%);
                        }

                        @keyframes float {
                            0%, 100% {
                                transform: translateY(0) scale(1);
                                opacity: 0.15;
                            }
                            50% {
                                transform: translateY(-20px) scale(1.1);
                                opacity: 0.4;
                            }
                        }
                    }

                    .content-layer {
                    position: relative;
                    z-index: 20;
                    height: 100%;
                    pointer-events: auto;
                    }
            `}</style>
        </div>
    );
};

export default SciFiBackground;
