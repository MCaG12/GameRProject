import './App.css'

import {PixelGridCreator, Present} from './FrontEndComponents/PixelGridCreator'
import { useEffect, useMemo, useRef, useState } from 'react';
import type GlobalStates from './FrontEndComponents/interface/GlobalStates';
import HandleGameProcess from './FrontEndComponents/functions/HandleGameProcess';
import HandleGameInitialization from './FrontEndComponents/functions/HandleGameInitialization';

let initPromise: Promise<GlobalStates> | null = null;

function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

    const game = useMemo(() => ({ t: 0 }), []);

    const [GlobalInfo, setGlobalInfo] = useState<GlobalStates | null>(null);
    const [GameLoaded, setGameLoaded] = useState(false);

    // Initialize game
    useEffect(() => {
        let cancelled = false;
        initPromise ??= HandleGameInitialization();

        initPromise
            .then((result) => {
                if (cancelled) return;
                setGlobalInfo(result);
                setGameLoaded(true);
            })
            .catch((error) => console.error("Game initialization failed:", error));

        return () => {
            cancelled = true;
        };
    }, []);

    // Game loop
    useEffect(() => {
        if (!GameLoaded || !GlobalInfo) return;

        const canvas = canvasRef.current;
        
        if (!canvas) return;

        canvas.requestPointerLock();
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            GlobalInfo.LastKeyPressed = e.key.toLowerCase();
        };

        const handleMouseMovement = (e: MouseEvent) => 
        {
            GlobalInfo.CurrentMouseDelta.CoordinateX += e.movementX;
            GlobalInfo.CurrentMouseDelta.CoordinateY += e.movementY;
        }

        const handleKeyUp = () => {
            GlobalInfo.LastKeyPressed = "";
        };


        window.addEventListener('mousemove', handleMouseMovement);
        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);

        const update = () => {
            game.t++;
            HandleGameProcess(GlobalInfo);

        };

        let last = performance.now();
        let acc = 0;
        let raf = 0;

        const frame = (now: number) => {
            acc += Math.min(now - last, 250);
            last = now;

            while (acc >= GlobalInfo.GameStep) {
                update();
                acc -= GlobalInfo.GameStep;
            }

            Present(
                ctx,
                GlobalInfo.PixelBuffer.GetPixelBuffer(),
                GlobalInfo.GridWidth,
                GlobalInfo.GridHeight
            );

            raf = requestAnimationFrame(frame);
        };

        raf = requestAnimationFrame(frame);

        return () => {
            cancelAnimationFrame(raf);

            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };

    }, [GameLoaded, GlobalInfo, game]);

  return (
    <>
      { GlobalInfo != null && 
        <div style={{width: '100wh', height: '100vh', backgroundColor:"red"}}>
          <PixelGridCreator 
            p_n_Cols={GlobalInfo.GridHeight} 
            p_n_Rows={GlobalInfo.GridWidth} 
            p_n_PixelSize={1} 
            p_CanvasRef={canvasRef} 
            p_b_Tilted={false} 
          />
        </div>
      }
    </>
  );
}

export default App
