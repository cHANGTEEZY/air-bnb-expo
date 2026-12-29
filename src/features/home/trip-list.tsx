import { EmptyStays } from "./components/empty-stays";
import { StayGrid } from "./components/stay-grid";
import { useTrips } from "./trips";

export default function Trips() {
  const { trips } = useTrips();
  return (
    <StayGrid
      data={trips.map((trip) => trip.stay)}
      planned
      empty={
        <EmptyStays
          title="Plan a weekend away"
          message="Open a stay and choose a weekend to add it to your trips."
          action
          trips
        />
      }
    />
  );
}
