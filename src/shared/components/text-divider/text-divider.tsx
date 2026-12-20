import type { PropsWithChildren } from 'react'

export default function TextDivider({ children }: PropsWithChildren) {
  return <div className="text-divider"><div>{children}</div></div>
}
