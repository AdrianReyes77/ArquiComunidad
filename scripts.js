// funciones utilitarias compartidas
function escapeHtml(s){ return (s||'').toString().replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }

// UID
function uid(){ return Date.now().toString(36) + Math.random().toString(36).substr(2,5); }

// Esto evita errores si se abre la página directamente sin sesión
if (typeof window !== 'undefined') {
  window.addEventListener('error', function(e){ /* evita mostrar stack en demos */ }, true);
}
