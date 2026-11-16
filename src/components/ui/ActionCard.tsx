import { Icon } from "../icons/Icon";
import { Card } from "./Card";
import { Text } from "./Text";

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
            <Text weight="bold">
              Zálivka <Text as="span">(3 rostliny)</Text>
            </Text>
            <Text>Dnes</Text>
          </div>
        </div>
        <div className="glass p-1 rounded-xl h-full w-10.5 flex items-center justify-center">
          <Icon variant="chevronR" size="s" />
        </div>
      </div>
    </Card>
  );
}
