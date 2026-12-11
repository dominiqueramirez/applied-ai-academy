import { createContext, useContext } from 'react'

// Page-level registry so each glossary term auto-links only once per page (first block to claim it wins).
export const TermScopeContext = createContext(null)

export function useTermClaim(ownerKey) {
  const owners = useContext(TermScopeContext)
  return (id) => {
    if (!owners) return true
    const owner = owners.get(id)
    if (owner === undefined) { owners.set(id, ownerKey); return true }
    return owner === ownerKey
  }
}
