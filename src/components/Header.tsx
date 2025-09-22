import Logo from "./icon/Logo";


export default function Header() {
  return (
    <header className="h-[83px] w-full flex justify-start items-center px-4">
      <Logo className="w-[220px] h-auto" />
    </header>
  )
}
