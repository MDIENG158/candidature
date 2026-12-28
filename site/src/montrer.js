/* Ouvre le détail si besoin, fait défiler jusqu'au passage et le surligne un instant. */
export function montrer(e, id) {
  const cible = document.getElementById(id);
  if (!cible) return;
  e.preventDefault();
  const repli = cible.closest('details');
  if (repli) repli.open = true;
  cible.classList.remove('cible-fin');
  cible.classList.add('cible');
  cible.tabIndex = -1;
  cible.focus({ preventScroll: true });
  cible.scrollIntoView({ block: 'center' });
  setTimeout(() => { cible.classList.add('cible-fin'); cible.classList.remove('cible'); }, 1800);
}
