interface ActionHeaderProps {
  title: string;
}

//TODO: Dořešit odkaz "Zobrazit vše" - chci tu komponentu nějak více zobecnit aby byla použitelná i pro nadpis na detailu úkolů?

export function ActionHeader({ title }: ActionHeaderProps) {
  return (
    <div className="flex justify-between items-baseline">
      <h2>{title}</h2>
      <p>Zobrazit vše</p>
    </div>
  );
}
