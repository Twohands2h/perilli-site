'use client';

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';

// fadeIn=false: niente shimmer né dissolvenza all'arrivo dell'immagine (per le immagini above the fold
// che sono l'elemento LCP: l'opacità 0 iniziale ne ritarderebbe la comparsa). Default: comportamento di sempre.
export default function SafeImage({ fadeIn = true, ...props }: ImageProps & { fadeIn?: boolean }) {
    const [failed, setFailed] = useState(false);
    const [loaded, setLoaded] = useState(!fadeIn);

    if (failed) {
        return <div className="w-full h-full bg-[#131313]" />;
    }

    return (
        <>
            {fadeIn && !loaded && (
                <div
                    className="absolute inset-0 z-[1]"
                    style={{
                        background: 'linear-gradient(110deg, #1a1a1a 30%, #2a2a2a 50%, #1a1a1a 70%)',
                        backgroundSize: '200% 100%',
                        animation: 'shimmer 1.5s ease-in-out infinite',
                    }}
                />
            )}
            <Image
                {...props}
                alt={props.alt ?? ''}
                quality={props.quality ?? 90}
                onError={() => setFailed(true)}
                onLoad={() => setLoaded(true)}
                className={`${props.className || ''} transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
            />
        </>
    );
}