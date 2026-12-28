import plant1 from "../../assets/plant1.webp";
import { Card } from "../ui/Card";

//TODO: Ikona lokace
//TODO: Badge

export function PlantCard() {
  return (
    <Card className="w-45 flex flex-col gap-1 shadow-none">
      <div className="bg-overlay rounded-t-xl p-1 h-30 flex justify-center">
        <img className="max-h-full max-w-full" src={plant1} alt="plant1" />
      </div>
      <div className="text-center">
        <h2>Monstera deliciosa</h2>
        <p>Obývák</p>
        <p>Spokojená</p>
      </div>
    </Card>
  );
}
