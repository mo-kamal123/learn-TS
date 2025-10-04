import type { ReactNode } from "react"

type Props = {
    children: ReactNode
}

const Heading = ({children}: Props) => {
  return (
    <div>{children}</div>
  )
}
export default Heading