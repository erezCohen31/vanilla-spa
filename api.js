import { config } from "./env/config.env.js";
const url =
  "https://newsapi.org/v2/everything?" +
  "q=Apple&" +
  "from=2025-08-15&" +
  "sortBy=popularity&" +
  `apiKey=${config.MY_KEY}`;

export async function getNews() {
  /*const sampleNews = [
    {
      title: "Apple dévoile le nouvel iPhone 16",
      author: "Jean Dupont",
      urlToImage: "https://via.placeholder.com/120x80",
      description:
        "Apple présente son nouveau smartphone avec des fonctionnalités innovantes.",
      content:
        "Le nouvel iPhone 16 propose un écran plus grand, une meilleure autonomie et un appareil photo amélioré...",
    },
    {
      title: "Tesla ouvre une nouvelle usine en Europe",
      author: "Alice Martin",
      urlToImage: "https://via.placeholder.com/120x80",
      description:
        "Tesla étend sa production de voitures électriques en Europe.",
      content:
        "L’usine située en Allemagne permettra de produire 500 000 véhicules par an, renforçant la présence de Tesla sur le marché européen...",
    },
    {
      title: "La NASA annonce une mission vers Mars",
      author: "Robert Klein",
      urlToImage: "https://via.placeholder.com/120x80",
      description:
        "Une nouvelle mission robotique est prévue pour explorer la surface de Mars.",
      content:
        "La mission, prévue pour 2026, transportera un rover capable d'analyser la composition du sol et rechercher des signes de vie passée...",
    },
    {
      title: "Netflix lance sa nouvelle série à succès",
      author: "Sophie Lambert",
      urlToImage: "https://via.placeholder.com/120x80",
      description:
        "Une série dramatique qui captive déjà des millions de spectateurs.",
      content:
        "La série raconte l’histoire d’un détective résolvant des crimes mystérieux dans une ville fictive, avec des rebondissements surprenants...",
    },
    {
      title: "Google améliore son moteur de recherche avec l’IA",
      author: "Marc Leblanc",
      urlToImage: "https://via.placeholder.com/120x80",
      description:
        "Google intègre l’intelligence artificielle pour fournir des réponses plus précises.",
      content:
        "La nouvelle mise à jour permet aux utilisateurs d’obtenir des réponses contextuelles et personnalisées grâce à l’IA, améliorant l’expérience de recherche...",
    },
  ];
*/
  try {
    const response = await fetch(url);
    const data = await response.json();
    return data.articles;
  } catch (error) {
    console.error("Erreur lors de la récupération :", error);
  }
  return sampleNews;
}
