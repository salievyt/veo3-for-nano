/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';
import { GenerationMode, HistoryItem } from '../types';
import { FilmIcon, FramesModeIcon, ReferencesModeIcon, TextModeIcon, XMarkIcon } from './icons';

interface HistorySidebarProps {
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  selectedId: string | null;
  isOpen: boolean;
  onClose: () => void;
}

const modeIcons: Record<GenerationMode, React.ReactNode> = {
  [GenerationMode.TEXT_TO_VIDEO]: <TextModeIcon className="w-4 h-4" />,
  [GenerationMode.FRAMES_TO_VIDEO]: <FramesModeIcon className="w-4 h-4" />,
  [GenerationMode.REFERENCES_TO_VIDEO]: (
    <ReferencesModeIcon className="w-4 h-4" />
  ),
  [GenerationMode.EXTEND_VIDEO]: <FilmIcon className="w-4 h-4" />,
};

const HistorySidebar: React.FC<HistorySidebarProps> = ({
  history,
  onSelect,
  selectedId,
  isOpen,
  onClose,
}) => {
  return (
    <div
      className={`fixed inset-y-0 right-0 w-80 bg-[#121212] border-l border-gray-800 shadow-2xl transform transition-transform duration-300 ease-in-out z-40 flex flex-col ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
      <div className="p-4 border-b border-gray-800 flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">History</h2>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition-colors">
          <XMarkIcon className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {history.length === 0 ? (
          <div className="text-center text-gray-500 mt-10">
            <p>No history yet.</p>
            <p className="text-sm mt-2">Generate a video to see it here.</p>
          </div>
        ) : (
          history.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelect(item)}
              className={`group cursor-pointer rounded-xl overflow-hidden border transition-all ${
                selectedId === item.id
                  ? 'bg-gray-800 border-indigo-500 ring-1 ring-indigo-500'
                  : 'bg-[#1a1a1a] border-gray-800 hover:border-gray-600'
              }`}>
              <div className="relative aspect-video bg-black">
                <video
                  src={item.result.objectUrl}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  muted
                  playsInline
                  onMouseOver={(e) => e.currentTarget.play()}
                  onMouseOut={(e) => {
                    e.currentTarget.pause();
                    e.currentTarget.currentTime = 0;
                  }}
                />
                <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-medium text-white flex items-center gap-1">
                  {modeIcons[item.params.mode]}
                  {item.params.resolution}
                </div>
              </div>
              <div className="p-3">
                <p className="text-sm text-gray-200 line-clamp-2 mb-2 font-medium">
                  {item.params.prompt || (
                    <span className="italic text-gray-500">
                      No text prompt
                    </span>
                  )}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{new Date(item.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                    <span className="capitalize text-indigo-400">{item.params.mode.split(' ')[0]}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HistorySidebar;
