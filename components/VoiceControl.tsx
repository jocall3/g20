import React, { useState } from 'react';
import { View } from '../types';

interface VoiceControlProps {
  setActiveView: (view: View) => void;
}

const VoiceControl: React.FC<VoiceControlProps> = ({ setActiveView }) => {
  const [isListening, setIsListening] = useState(false);

  const toggleListening = () => {
    setIsListening(!isListening);
    // Voice recognition logic would go here
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={toggleListening}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all transform hover:scale-110 ${isListening ? 'bg-red-500 animate-pulse' : 'bg-blue-600 hover:bg-blue-500'}`}
      >
        <i className={`fas ${isListening ? 'fa-microphone' : 'fa-microphone-alt'} text-white text-xl`}></i>
      </button>
      {isListening && (
        <div className="absolute bottom-16 right-0 bg-gray-800/90 backdrop-blur-md p-4 rounded-xl border border-gray-700 w-64 text-sm text-gray-300 shadow-2xl">
          <p className="font-medium text-white mb-1">Listening...</p>
          <p className="italic">"Show me my transactions"</p>
        </div>
      )}
    </div>
  );
};

export default VoiceControl;
