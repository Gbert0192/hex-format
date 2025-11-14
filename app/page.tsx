'use client';

import { useState } from 'react';

function hexToKotlinColor(hex: string, opacityPercent: number = 100): string {
  // Bersihkan '#'
  const clean = hex.replace(/^#/, '');

  // Konversi opacity persen → alpha hex
  const alphaDecimal = Math.round((opacityPercent / 100) * 255);
  const alphaHex = alphaDecimal.toString(16).padStart(2, '0').toUpperCase();

  // Gabungkan ke format Kotlin 0xAARRGGBB
  return `0x${alphaHex}${clean.toUpperCase()}`;
}

export default function Home() {
  const [hexColor, setHexColor] = useState('#718EA7');
  const [opacity, setOpacity] = useState(100);
  const [output, setOutput] = useState('0xFF718EA7');

  const handleHexChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHexColor(e.target.value);
    setOutput(hexToKotlinColor(e.target.value, opacity));
  };

  const handleOpacityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    setOpacity(value);
    setOutput(hexToKotlinColor(hexColor, value));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-light text-gray-900 dark:text-gray-100">
            Hex to Kotlin Color
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Convert hex colors to Kotlin format (0xAARRGGBB)
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 space-y-4">
          {/* Hex Color Input */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-gray-600 dark:text-gray-300 uppercase tracking-wide">
              Hex Color
            </label>
            <div className="flex gap-3 items-center">
              <input
                type="color"
                value={hexColor}
                onChange={handleHexChange}
                className="h-12 w-12 rounded border border-gray-300 dark:border-gray-600 cursor-pointer"
              />
              <input
                type="text"
                value={hexColor}
                onChange={handleHexChange}
                placeholder="#718EA7"
                className="flex-1 px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>
          </div>

          {/* Opacity Input */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-gray-600 dark:text-gray-300 uppercase tracking-wide">
              Opacity ({opacity}%)
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={opacity}
              onChange={handleOpacityChange}
              className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          {/* Output */}
          <div className="space-y-2 pt-2">
            <label className="text-xs font-medium text-gray-600 dark:text-gray-300 uppercase tracking-wide">
              Kotlin Format
            </label>
            <div className="relative">
              <input
                type="text"
                value={output}
                readOnly
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-gray-100 font-mono text-lg focus:outline-none"
              />
              <button
                onClick={() => navigator.clipboard.writeText(output)}
                className="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-1 text-xs bg-blue-500 hover:bg-blue-600 text-white rounded transition"
              >
                Copy
              </button>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-xs text-gray-400 dark:text-gray-500">
            Format: 0xAARRGGBB (AA = Alpha, RR = Red, GG = Green, BB = Blue)
          </p>
        </div>
      </div>
    </div>
  );
}
