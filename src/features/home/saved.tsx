import { EmptyStays } from "./components/empty-stays";
import { StayGrid } from "./components/stay-grid";
import { useTrips } from "./trips";

export default function Saved() {
  const { saved } = useTrips();
  return (
    <StayGrid
      data={saved}
      empty={
        <EmptyStays
          title="Save your favorites"
          message="Tap the heart on a stay to find it here."
          action
        />
      }
    />
  );
}
