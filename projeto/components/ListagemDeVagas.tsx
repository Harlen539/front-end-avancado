import MuralDeVagas from "@/components/MuralDeVagas";
import { listarVagasAbertas } from "@/lib/api";

export default async function ListagemDeVagas() {
  const vagas = await listarVagasAbertas();
  return <MuralDeVagas vagas={vagas} />;
}
