/**
 * Returns the correct schema.org author node for a name published on the site.
 * Team bylines are organizations; named people are people. This keeps the
 * Article markup factual without inventing profiles for either.
 */
export function authorNode(name: string) {
  const isTeam = /wild path|team|équipe|equipo/i.test(name)
  return isTeam
    ? { '@type': 'Organization', name }
    : { '@type': 'Person', name }
}
