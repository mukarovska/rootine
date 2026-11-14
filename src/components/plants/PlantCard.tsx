import plant1 from "../../assets/plant1.png";
import { Card } from "../ui/Card";
import { Text } from "../ui/Text";

//TODO: Ikona lokace
//TODO: Badge

export function PlantCard() {
  return (
    <Card className="min-w-40 flex flex-col p-2 gap-1">
      <div className="bg-overlay rounded-t-xl p-1 h-30 flex justify-center">
        <img className="max-h-full max-w-full" src={plant1} alt="plant1" />
      </div>
      <div className="text-center">
        <Text variant="h2" weight="bold">
          Monstera deliciosa
        </Text>
        <Text>Obývák</Text>
        <Text>Spokojená</Text>
      </div>
    </Card>
  );
}
