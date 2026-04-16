// src/App.tsx
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from '@shared/config/query-client'

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <div className="text-center space-y-3">
          <h1 className="text-3xl font-semibold">Learn · Nedu</h1>
          <p className="text-muted-foreground">
            Learner portal skeleton is running. Mocks enabled — check console for <code>[MSW]</code> messages.
          </p>
        </div>
      </div>
    </QueryClientProvider>
  )
}
