import { useEffect } from 'react'

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Applied AI Academy` : 'Applied AI Academy: AI explained from the very beginning'
  }, [title])
}
