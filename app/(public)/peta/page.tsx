import { getPOIs } from "@/app/data/public/get-poi";
import PetaClient from "./_components/PetaClient";

export const dynamic = "force-dynamic";

export default async function PetaPage() {
  const pois = await getPOIs();

  return (
    <div>
      <PetaClient pois={pois} />
    </div>
  );
}
