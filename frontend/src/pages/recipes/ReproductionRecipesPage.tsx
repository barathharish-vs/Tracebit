import { useMemo, useState } from 'react';
import { Check, Copy, FlaskConical } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppShell } from '../../components/layout';
import { Badge, Button, Card, EmptyState, SearchInput } from '../../components/ui';
import { DEMO_RECIPES } from '../../data/recipes';

export function ReproductionRecipesPage() {
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string>(DEMO_RECIPES[0]?.id ?? '');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return DEMO_RECIPES;
    return DEMO_RECIPES.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.investigationId.toLowerCase().includes(q) ||
        r.browser.toLowerCase().includes(q)
    );
  }, [search]);

  const activeRecipe = filtered.find((r) => r.id === selectedId) ?? filtered[0];

  const handleCopy = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <AppShell breadcrumbs={[{ label: 'Workspace' }, { label: 'Reproduction Recipes' }]}>
      <div className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-3xl tracking-tight text-polar-night">Reproduction Recipes</h1>
            <p className="mt-1 text-sm text-muted-grey">
              Illustrative step-by-step guides and Playwright test previews derived from captured sessions.
            </p>
          </div>
          <Badge variant="warning">Illustrative Preview</Badge>
        </div>

        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search recipes by title, investigation ID, or browser..."
          className="max-w-md"
        />

        {filtered.length === 0 ? (
          <EmptyState
            icon={<FlaskConical className="h-6 w-6" />}
            title="No recipes match your search"
            description="Try a different keyword or clear the search input."
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="space-y-3">
              {filtered.map((recipe) => (
                <button
                  key={recipe.id}
                  type="button"
                  onClick={() => setSelectedId(recipe.id)}
                  className={`w-full rounded-lg border p-4 text-left transition-colors cursor-pointer ${
                    activeRecipe?.id === recipe.id
                      ? 'border-aurora-green bg-slate-blue'
                      : 'border-border bg-surface-low hover:bg-slate-blue/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-aurora-green">{recipe.id}</span>
                    <Badge variant="neutral">{recipe.investigationId}</Badge>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-polar-night">{recipe.title}</p>
                  <p className="mt-1 text-xs text-muted-grey">{recipe.browser}</p>
                </button>
              ))}
            </div>

            {activeRecipe ? (
              <Card padding="lg" className="lg:col-span-2 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-xl text-polar-night">{activeRecipe.title}</h2>
                  <Link
                    to={`/investigations/${activeRecipe.investigationId}`}
                    className="font-mono text-xs text-aurora-green hover:underline"
                  >
                    View {activeRecipe.investigationId}
                  </Link>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-grey">
                    Steps to Reproduce
                  </h3>
                  <ol className="list-decimal list-inside space-y-1.5 text-sm text-polar-night">
                    {activeRecipe.steps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                  <div className="rounded-xl border border-aurora-green/40 bg-[#E7FBF2] p-3.5 space-y-1">
                    <span className="font-semibold text-polar-night">Expected Result</span>
                    <p className="text-[#334155]">{activeRecipe.expectedResult}</p>
                  </div>
                  <div className="rounded-xl border border-error-red/25 bg-[#FFF0F2] p-3.5 space-y-1">
                    <span className="font-semibold text-error-red">Actual Result</span>
                    <p className="text-[#334155]">{activeRecipe.actualResult}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-grey">
                      Playwright Test Preview (Not Executed)
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      leftIcon={
                        copiedId === activeRecipe.id ? (
                          <Check className="h-3.5 w-3.5 text-aurora-green" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )
                      }
                      onClick={() => handleCopy(activeRecipe.id, activeRecipe.playwrightCode)}
                    >
                      {copiedId === activeRecipe.id ? 'Copied' : 'Copy Code'}
                    </Button>
                  </div>
                  <pre className="overflow-x-auto rounded-md border border-border bg-polar-night p-4 font-mono text-xs leading-relaxed text-frost-white">
                    <code>{activeRecipe.playwrightCode}</code>
                  </pre>
                </div>
              </Card>
            ) : null}
          </div>
        )}
      </div>
    </AppShell>
  );
}
