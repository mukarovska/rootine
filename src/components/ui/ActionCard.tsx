import { Icon } from "../icons/Icon";
import { Card } from "./Card";

//TODO: interaktivní data
//TODO: interaktivní action tlačítko

export function ActionCard() {
  return (
    <Card className="h-15">
      <div className="h-full flex justify-between">
        <div className="h-full flex items-center gap-2">
          <div className="bg-overlay p-1 rounded-xl h-full w-10.5 flex items-center justify-center">
            <Icon variant="water" size="s" />
          </div>
          <div className="flex flex-col">
            <p className="font-bold">
              Zálivka <span className="font-light">(3 rostliny)</span>
            </p>
            <p>Dnes</p>
          </div>
        </div>
        <div className="glass p-1 rounded-xl h-full w-10.5 flex items-center justify-center">
          <Icon variant="chevronR" size="xs" />
        </div>
      </div>
    </Card>
  );
}
