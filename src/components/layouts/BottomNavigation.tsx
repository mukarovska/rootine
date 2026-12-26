import { Icon } from "../icons/Icon";

//TODO: Dodělat texty + active stavy

export function BottomNavigation() {
  return (
    <nav className="h-17 rounded-t-xl bg-primary p-2 fixed bottom-0 inset-x-0">
      <div className="h-full max-w-[80%] m-auto flex justify-between items-center">
        <Icon variant="home" color="secondary" />
        <Icon variant="leaf" color="secondary" />
        <Icon variant="plus" color="secondary" />
        <Icon variant="water" color="secondary" />
        <Icon variant="user" color="secondary" />
      </div>
    </nav>
  );
}
