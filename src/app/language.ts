export type Language = 'pt' | 'en';

/** O idioma desta versão do site. Vem da própria tradução, então vale também em `ng serve` e nos testes. */
export const LANGUAGE =
  $localize`:Código do idioma desta versão do site (pt ou en)@@idioma:pt` as Language;

/** O português fica na raiz e o inglês em /en, com os mesmos caminhos depois disso. */
export function pathIn(language: Language, path: string): string {
  return language === 'en' ? `/en${path}` : path;
}
