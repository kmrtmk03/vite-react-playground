import type { ReactElement } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useVoiceRecorder } from '../hooks/useVoiceRecorder'
import './VoiceRecorder.sass'

const VoiceRecorder = (): ReactElement => {
  const {
    isRecording,
    timeLeft,
    audioUrl,
    startRecording,
    stopRecording
  } = useVoiceRecorder()

  return (
    <div className="voice-recorder">
      <h2 className="recorder-title">5秒間ボイスレコーダー</h2>

      <div className={`status-badge ${isRecording ? 'recording' : ''}`}>
        {isRecording ? '録音中...' : '待機中'}
      </div>

      <div className="button-container">
        <AnimatePresence>
          {isRecording && (
            <>
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="ripple"
                  initial={{ scale: 1, opacity: 0.5 }}
                  animate={{ scale: 2, opacity: 0 }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.5,
                    ease: "easeOut"
                  }}
                />
              ))}
            </>
          )}
        </AnimatePresence>

        <button
          className="record-button"
          onClick={isRecording ? stopRecording : startRecording}
          disabled={isRecording && timeLeft === 0}
        >
          <div className="icon">
            <svg viewBox="0 0 24 24">
              {isRecording ? (
                <path d="M6 6h12v12H6z" />
              ) : (
                <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
              )}
            </svg>
          </div>
        </button>
      </div>

      <div className="timer">
        {timeLeft.toFixed(0)}s
      </div>

      {audioUrl && !isRecording && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="audio-preview"
        >
          <audio src={audioUrl} controls />
        </motion.div>
      )}
    </div>
  )
}

export default VoiceRecorder
