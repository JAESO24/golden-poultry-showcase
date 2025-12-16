// src/components/SplashScreen.tsx
import { useEffect } from "react";
import pubImage from "../assets/pub-volaillesdor.png"; // chemin relatif depuis components

interface SplashScreenProps {
  onClose: () => void;
  duration?: number;
}

export default function SplashScreen({ onClose, duration = 5000 }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => onClose(), duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80">
      <div className="relative w-full max-w-md p-4 bg-white rounded-xl shadow-xl">
        <img
          src={pubImage} // importé depuis src/assets
          alt="Publicité Volaille d'Or"
          className="w-full h-auto rounded-lg"
        />
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white bg-red-600 hover:bg-red-700 px-3 py-1 rounded-full font-bold"
        >
          X
        </button>
      </div>
    </div>
  );
}
