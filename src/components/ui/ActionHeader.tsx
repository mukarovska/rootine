import { Text } from "../ui/Text";

interface ActionHeaderProps {
  title: string;
}

//TODO: Dořešit odkaz "Zobrazit vše" - chci tu komponentu nějak více zobecnit aby byla použitelná i pro nadpis na detailu úkolů?

export function ActionHeader({ title }: ActionHeaderProps) {
  return (
    <div className="flex justify-between items-baseline">
      <Text variant="h2" weight="bold">
        {title}
      </Text>
      <Text variant="base">Zobrazit vše</Text>
    </div>
  );
}
