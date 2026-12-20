import horizontalLogo from "@/assets/madhur777-horizontal.png";
import verticalLogo from "@/assets/madhur777-vertical.png";

export function Brand({ vertical = false }: { vertical?: boolean }) {
  return (
    <img
      src={vertical ? verticalLogo : horizontalLogo}
      alt="Madhur 777"
      width={vertical ? 1774 : 2172}
      height={vertical ? 887 : 724}
      className={vertical ? "brand-logo brand-logo-vertical" : "brand-logo"}
      loading={vertical ? "lazy" : "eager"}
    />
  );
}
