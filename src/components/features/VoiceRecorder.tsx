'use client';

import { useVoiceRecorder } from '@/hooks';
import { MicrophoneIcon, StopIcon, RecordIcon, PlayIcon, VolumeIcon, RefreshIcon } from '../ui/icons';

export function VoiceRecorder() {
  const {
    isRecording,
    audioUrl,
    error,
    startRecording,
    stopRecording,
    clearRecording,
  } = useVoiceRecorder();

  return (
    <div className="flex flex-col space-y-2 p-4 bg-surface border border-border rounded-xl shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-foreground">
          Mündliche Aufzeichnung
        </span>
        {isRecording && (
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
          </span>
        )}
      </div>

      <div className="flex items-center space-x-3">
        {!isRecording && !audioUrl ? (
          <button
            onClick={startRecording}
            className="flex items-center space-x-2 px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary text-xs font-semibold rounded-lg transition-all border border-primary/20"
          >
            <MicrophoneIcon className="h-4 w-4" />
            <span>Aufnehmen</span>
          </button>
        ) : isRecording ? (
          <button
            onClick={stopRecording}
            className="flex items-center space-x-2 px-3 py-1.5 bg-red-100 hover:bg-red-200 text-red-700 text-xs font-semibold rounded-lg transition-all border border-red-200 dark:bg-red-950/30 dark:text-red-300 dark:border-red-900/30"
          >
            <StopIcon className="h-4 w-4" />
            <span>Stoppen</span>
          </button>
        ) : (
          <div className="flex items-center space-x-2 w-full">
            <audio src={audioUrl || ''} controls className="h-8 max-w-full flex-1" />
            <button
              onClick={clearRecording}
              className="p-1.5 rounded-lg text-muted hover:text-foreground hover:bg-border/20 transition-all border border-border"
              title="Neu aufnehmen"
            >
              <RefreshIcon className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {error && (
        <p className="text-xs text-red-500 font-medium mt-1">
          {error}
        </p>
      )}
    </div>
  );
}
