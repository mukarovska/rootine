import plant from "../../assets/hero-pothos.png";
import logo from "../../assets/rootineLogoText.svg";

//TODO: Použít načtená data
//TODO: Vylepšit stylování a responzivitu obrázku
//TODO: Měnit pozdrav dle denní doby - ale pak to bude složitější s šířkou textu a obrázkem

export function DashboardHeader() {
  return (
    <div className="flex flex-col gap-6 mb-6">
      <div className="pt-7.5 flex justify-center">
        <img src={logo} alt="Rootine" className="max-w-50 w-[45%]" />
      </div>
      <div className="flex flex-col gap-2 max-w-[54%]">
        <h1 className="font-light">
          Dobrý den, <span className="block font-bold">Karolíno</span>
        </h1>
        <p className="text-h2">Pojďme se podívat, co tě dnes čeká...</p>
      </div>
      <div className="absolute w-48 -top-5 -right-7">
        <img src={plant} alt="pothos" />
      </div>
    </div>
  );
}
