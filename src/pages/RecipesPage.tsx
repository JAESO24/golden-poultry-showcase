import { ArrowUpRight, Clock3, UsersRound } from "lucide-react";
import Split from "@/components/Split";
import { recipes } from "@/lib/siteData";

export default function RecipesPage() {
  return (
    <>
      <section className="page-head shell">
        <p className="kicker" data-reveal>Recettes</p>
        <Split as="h1" lines={["Et maintenant,", "on cuisine quoi ?"]} />
        <p className="page-lead" data-reveal>Quatre recettes qu’on aime bien, publiées par nos confrères de Coqivoire. Chaque carte ouvre la recette complète sur leur site.</p>
      </section>

      <div className="shell recipes" data-stagger>
        {recipes.map((recipe) => (
          <a className="recipe" key={recipe.href} href={recipe.href} target="_blank" rel="noreferrer">
            <span className="recipe-photo"><img src={recipe.image} alt={recipe.alt} loading="lazy" /></span>
            <span className="recipe-body">
              <span className="recipe-uses">Avec : {recipe.uses}</span>
              <strong>{recipe.title}</strong>
              <span className="recipe-meta"><span><Clock3 size={14} aria-hidden="true" />{recipe.time}</span><span><UsersRound size={14} aria-hidden="true" />{recipe.servings}</span></span>
            </span>
            <ArrowUpRight className="recipe-arrow" size={20} aria-hidden="true" />
          </a>
        ))}
      </div>
      <p className="shell credit">Recettes et photos : © Coqivoire. Chaque carte renvoie vers la page d’origine.</p>
    </>
  );
}
