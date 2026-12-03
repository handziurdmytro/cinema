import { useCallback, useEffect, useState } from 'react'

export function useAsync(asyncFn) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState({ asyncFn: null, attempt: -1 })

  useEffect(() => {
    let cancelled = false

    asyncFn().then(
      (data) => {
        if (!cancelled) setResult({ asyncFn, attempt, data, error: null })
      },
      (error) => {
        if (!cancelled) setResult({ asyncFn, attempt, data: null, error })
      },
    )

    return () => {
      cancelled = true
    }
  }, [asyncFn, attempt])

  const retry = useCallback(() => setAttempt((value) => value + 1), [])
  const isCurrent = result.asyncFn === asyncFn && result.attempt === attempt

  return {
    data: isCurrent ? result.data : null,
    error: isCurrent ? result.error : null,
    isLoading: !isCurrent,
    retry,
  }
}
