import { getPois } from "@/app/data/admin/get-pois";
import PetaManager from "./_components/PetaManager";

export default async function GISManagerPage() {
  const pois = await getPois();

  return <PetaManager pois={pois} />;
}
