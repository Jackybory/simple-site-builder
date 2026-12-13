import brunoShirt from "@/assets/item-bruno-fernandes.jpg";
import haalandShirt from "@/assets/item-haaland-shirt.jpg";
import liverpoolBall from "@/assets/item-liverpool-ball.jpg";
import manUtdCard from "@/assets/item-man-utd-card.jpg";
import manUtdSquadShirt from "@/assets/item-man-utd-squad.jpg";
import sakaShirt from "@/assets/item-saka-shirt.jpg";
import salahShirt from "@/assets/item-salah-shirt.jpg";
import tottenhamShirt from "@/assets/item-tottenham-shirt.jpg";

export type Listing = {
  id: string;
  title: string;
  club: string;
  category: "Signed Shirt" | "Match Ball" | "Trading Card";
  detail: string;
  description: string;
  price: number;
  image: string;
  condition: string;
  authentication: string;
  shipping: string;
  reference: string;
  tag?: string;
};

const shipText = "Insured, tracked UK & worldwide courier delivery.";

export const listings: Listing[] = [
  {
    id: "bruno-fernandes-match-worn-shirt",
    title: "Signed Bruno Fernandes Manchester United Shirt, Framed",
    club: "Manchester United",
    category: "Signed Shirt",
    detail: "Match-worn · hand-signed · framed",
    description:
      "A Manchester United home shirt worn in first-team action and hand-signed by captain Bruno Fernandes, professionally framed with UV-protective glazing.",
    price: 1850,
    image: brunoShirt,
    condition: "Match-worn; framed display",
    authentication: "Official Club Photo-Matched & Certificate of Authenticity",
    shipping: shipText,
    reference: "LL-2001",
    tag: "Match-Worn",
  },
  {
    id: "salah-signed-liverpool-shirt",
    title: "Signed Mohamed Salah Liverpool Shirt, Framed",
    club: "Liverpool",
    category: "Signed Shirt",
    detail: "Hand-signed · framed display",
    description:
      "A Liverpool home shirt personally signed by Mohamed Salah and presented in a museum-grade frame with official club hologram.",
    price: 1400,
    image: salahShirt,
    condition: "Mint; framed display",
    authentication: "Liverpool FC Official Hologram #LFC-8821",
    shipping: shipText,
    reference: "LL-2002",
    tag: "Signed",
  },
  {
    id: "haaland-signed-man-city-shirt",
    title: "Signed Erling Haaland Manchester City Shirt, Framed",
    club: "Manchester City",
    category: "Signed Shirt",
    detail: "Hand-signed · framed display",
    description:
      "A Manchester City home shirt signed on the back by Erling Haaland, mounted in a black presentation frame with engraved plaque.",
    price: 1500,
    image: haalandShirt,
    condition: "Mint; framed display",
    authentication: "Manchester City Official Certificate & Silver Plaque",
    shipping: shipText,
    reference: "LL-2003",
    tag: "Signed",
  },
  {
    id: "saka-signed-arsenal-shirt",
    title: "Signed Bukayo Saka Arsenal Shirt, Framed",
    club: "Arsenal",
    category: "Signed Shirt",
    detail: "Hand-signed · framed display",
    description:
      "An Arsenal home shirt signed by Bukayo Saka and presented in a protective timber frame.",
    price: 1100,
    image: sakaShirt,
    condition: "Mint; framed display",
    authentication: "Arsenal Official Authentication #ARS-7714",
    shipping: shipText,
    reference: "LL-2004",
    tag: "Signed",
  },
  {
    id: "man-utd-squad-signed-shirt",
    title: "Manchester United Squad-Signed Shirt, Framed",
    club: "Manchester United",
    category: "Signed Shirt",
    detail: "Multiple first-team signatures · framed",
    description:
      "A Manchester United home shirt signed across the front by members of the first-team squad and presented in a protective frame.",
    price: 1250,
    image: manUtdSquadShirt,
    condition: "Mint; framed display",
    authentication: "First-Team Foundation Signing Certificate",
    shipping: shipText,
    reference: "LL-2005",
    tag: "Squad-Signed",
  },
  {
    id: "tottenham-signed-shirt",
    title: "Tottenham Hotspur Squad-Signed Shirt, Framed",
    club: "Tottenham Hotspur",
    category: "Signed Shirt",
    detail: "Multiple signatures · framed",
    description:
      "A Tottenham Hotspur home shirt signed by members of the first-team squad and presented in a protective frame.",
    price: 950,
    image: tottenhamShirt,
    condition: "Mint; framed display",
    authentication: "Spurs Official Hologram & Certificate of Authenticity",
    shipping: shipText,
    reference: "LL-2006",
    tag: "Squad-Signed",
  },
  {
    id: "liverpool-steven-gerrard-football",
    title: "Signed Steven Gerrard Liverpool Football, Cased",
    club: "Liverpool",
    category: "Match Ball",
    detail: "Hand-signed · acrylic display case",
    description:
      "An official Liverpool football personally signed by club legend Steven Gerrard, presented in a clear acrylic display case with an engraved plaque.",
    price: 650,
    image: liverpoolBall,
    condition: "Display-ready; cased",
    authentication: "Personally Signed by Steven Gerrard · COA Included",
    shipping: shipText,
    reference: "LL-2007",
    tag: "Legend",
  },
  {
    id: "ronaldo-man-utd-trading-card",
    title: "Signed Cristiano Ronaldo Panini Prizm Card, Beckett 10",
    club: "Manchester United",
    category: "Trading Card",
    detail: "Hand-signed · Beckett 10 slab",
    description:
      "A 2021-22 Panini Prizm EPL Cristiano Ronaldo Manchester United card, hand-signed in blue ink and encased in a Beckett 10 Gem Mint slab.",
    price: 240,
    image: manUtdCard,
    condition: "Beckett 10 Gem Mint slab",
    authentication: "Beckett Authentication Services #00015006649",
    shipping: shipText,
    reference: "LL-2008",
    tag: "Beckett 10",
  },
];

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(n);
