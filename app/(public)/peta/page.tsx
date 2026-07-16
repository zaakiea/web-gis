import { getPois } from "@/app/data/public/get-pois";
import PetaClient from "./_components/PetaClient";

export const dynamic = "force-dynamic";

export default async function PetaPage() {
  const pois = await getPois();

  return (
    <div className="h-[calc(100vh-4rem)]">
      <PetaClient pois={pois} />
    </div>
  );
}
