export const cards = [
 {slug:'classic',name:'Carte Classic',subtitle:'Le modèle essentiel',color:'orange',description:'Une carte fictive au style orange, présentée dans ce prototype indépendant.',features:['Visuel orange emblématique','Illustration recto et verso','Fiche descriptive responsive']},
 {slug:'couleur',name:'Carte personnalisée',subtitle:'Une touche de couleur',color:'rainbow',description:'Une déclinaison colorée fictive pour illustrer plusieurs variantes.',features:['Palette multicolore','Présentation de variante','Comparaison visuelle']},
 {slug:'premium',name:'Carte Premium',subtitle:'Une présentation élégante',color:'black',description:'Un concept visuel sombre et élégant, créé uniquement pour cette démonstration.',features:['Style sombre','Détails fictifs','Présentation dédiée']},
 {slug:'virtuelle',name:'Carte virtuelle',subtitle:'Un exemple numérique',color:'purple',description:'Un exemple numérique fictif pour compléter la galerie du prototype.',features:['Concept numérique','Visuel adapté au mobile','Parcours de démonstration']}
] as const;
export function getCard(slug:string){return cards.find(c=>c.slug===slug)}
