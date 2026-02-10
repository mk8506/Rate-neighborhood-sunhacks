import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/area/$zipcode/review')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/area/$zipcode/review"!</div>
}
