import {createFileRoute} from '@tanstack/react-router'
import {getArea} from "../integrations/mock.ts";

export const Route = createFileRoute('/area/$zipcode')({
  loader: ({params: {zipcode}}) => getArea(Number.parseInt(zipcode)),
  component: RouteComponent,
})

function RouteComponent() {
  const area = Route.useLoaderData();

  if (!area) {
    return <div>Zip code not found</div>;
  }

  return <div>Hello {area.zipcode} - {area.city}</div>
}
