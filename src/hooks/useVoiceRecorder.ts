import { useState, useRef, useEffect, useCallback } from 'react'

const RECORDING_DURATION = 5000 // 5秒

interface UseVoiceRecorder {
  isRecording: boolean
  timeLeft: number
  audioUrl: string | null
  startRecording: () => Promise<void>
  stopRecording: () => void
}

export const useVoiceRecorder = (): UseVoiceRecorder => {
  const [isRecording, setIsRecording] = useState(false)
  const [timeLeft, setTimeLeft] = useState(RECORDING_DURATION / 1000)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)

  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const stopRecording = useCallback((): void => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop()
    }
    setIsRecording(false)
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const startRecording = async (): Promise<void> => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      chunksRef.current = []

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data)
        }
      }

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' })
        const url = URL.createObjectURL(audioBlob)
        setAudioUrl(url)

        // ストリームの停止
        stream.getTracks().forEach(track => track.stop())
      }

      mediaRecorder.start()
      setIsRecording(true)
      setTimeLeft(RECORDING_DURATION / 1000)

      // 5秒間のカウントダウンタイマー
      const startTime = Date.now()
      timerRef.current = setInterval(() => {
        const elapsed = Date.now() - startTime
        const remaining = Math.max(0, (RECORDING_DURATION - elapsed) / 1000)
        setTimeLeft(Math.ceil(remaining))

        if (remaining <= 0) {
          stopRecording()
        }
      }, 100)

    } catch (err) {
      console.error('録音の開始に失敗しました:', err)
      alert('マイクへのアクセスを許可してください。')
    }
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [])

  return {
    isRecording,
    timeLeft,
    audioUrl,
    startRecording,
    stopRecording
  }
}
