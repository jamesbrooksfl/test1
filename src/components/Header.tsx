import React, { useEffect, useState } from 'react'
import { Menu, Search, Sun, Moon } from 'lucide-react'

export function Header() {
  const [dark, setDark] = useState(false)
  useEffect(() => {
    const root = document.documentElement
    if (dark) root.classList.add('dark')
    else root.classList.remove('dark')
  }, [dark])

  return (
    <header className="sticky top-0 z-40 border-b bg-white/70 backdrop-blur dark:bg-zinc-900/70">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
        <button className="inline-flex h-10 w-10 items-center justify-center rounded-xl border">
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2 rounded-2xl border px-3 py-2 flex-1 max-w-xl">
          <Search className="h-4 w-4 text-zinc-400" />
          <input placeholder="Search…" className="w-full bg-transparent outline-none" />
        </div>
        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border"
          onClick={() => setDark(d => !d)}
          title="Toggle theme"
        >
          {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
        <div className="ml-1 flex items-center gap-3 rounded-2xl border px-3 py-2">
          <div className="size-7 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-500" />
          <div className="text-sm">
            <div className="font-medium">You</div>
            <div className="text-xs text-muted-foreground">Analyst</div>
          </div>
        </div>
      </div>
    </header>
  )
}
