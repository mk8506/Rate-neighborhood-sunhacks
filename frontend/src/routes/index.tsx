import {createFileRoute, Link} from '@tanstack/react-router'
import {useMemo, useState} from "react";
import {getAreas} from "../integrations/mock.ts";
import {Area} from "@/integrations/types.ts";

export const Route = createFileRoute('/')({
  loader: () => getAreas(),
  component: App,
})

function AreaResult({area}: { area: Area }) {
  return (
    <div className={"w-[450px] border-black border-2 py-3 px-5"}>
      <div>
        <span className={"text-2xl font-bold"}>{area.zipcode} </span>
        <span className={"text-2xl"}>in {area.city}</span>
      </div>

      <div>
        <span>{area.description}</span>
      </div>

      <Link
        to={"/area/$zipcode"}
        params={{
          zipcode: area.zipcode.toString()
        }}
        className={"inline-block py-3 px-5 border-2"}
      >
        View Details
      </Link>
    </div>
  )
}

function App() {
  const areas: Area[] = Route.useLoaderData();

  const [filter, setFilter] = useState("");

  const filteredAreas = useMemo(() =>
    areas.filter(area =>
      area.city.toLowerCase().includes(filter.toLowerCase()) ||
      area.zipcode.toString().includes(filter.toLowerCase())
    )
  , [filter]);

  return (
    <div className={"h-full w-full flex flex-col items-center gap-8"}>
      <div className={"flex flex-col items-center gap-4"}>
        <span className={"text-6xl font-bold"}>
          Neighborhood Reviews
        </span>

        <input
          className={"text-center w-full py-3 px-5"}
          type={"text"}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder={"Search by City or Zip Code"}
        />
      </div>

      <div className={"flex flex-col items-center gap-4"}>
        {filteredAreas.map(area => <AreaResult area={area} key={area.zipcode}/>)}
      </div>
    </div>
  )
}
