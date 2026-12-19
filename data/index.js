/**
 * Contenuti del sito, prima serviti dal middleware PHP (crossing-data-static).
 * Questo modulo replica le "action" di index.php leggendo i JSON in questa cartella,
 * quindi le risposte hanno la stessa forma di quelle del PHP.
 *
 * Per modificare un contenuto: editare il JSON corrispondente.
 *   - navigation.json      -> get_main_navigation
 *   - pages/<slug>.json    -> get_page (es. /location -> pages/location.json, / -> pages/home.json)
 *   - press.json, gallery.json, rooms-*.json, sitemap.json -> altre action
 */
import navigation from './navigation.json'
import sitemap from './sitemap.json'
import roomsCategories from './rooms-categories.json'
import roomsNavigation from './rooms-navigation.json'
import press from './press.json'
import gallery from './gallery.json'

// Copia profonda: i componenti non devono mutare i dati condivisi
const clone = data => JSON.parse(JSON.stringify(data))

async function getPage (slug) {
  if (slug === '/it') {
    slug = '/it/home'
  } else if (slug === '/' || !slug) {
    slug = '/home'
  }
  let page
  try {
    // webpack crea un chunk per ogni pagina: si carica solo quella richiesta
    const mod = await import(/* webpackChunkName: "page-data/[request]" */ `./pages${slug}.json`)
    page = clone(mod.default || mod)
  } catch (e) {
    page = {
      error: 'No page file found',
      message: 'La pagina richiesta non esiste'
    }
  }
  return { page, nav: clone(navigation) }
}

export async function callLocalApi (payload = {}) {
  switch (payload.action) {
    case 'test_debug':
      return clone(payload)
    case 'get_main_navigation':
      return clone(navigation)
    case 'get_sitemap':
      return clone(sitemap)
    case 'get_rooms_categories':
      return clone(roomsCategories)
    case 'get_rooms_navigation':
      return clone(roomsNavigation)
    case 'get_page':
      return getPage(payload.slug)
    case 'get_press':
      return clone(press)
    case 'get_gallery':
      return clone(gallery)
    default:
      return {
        error: 'no action',
        message: 'Non è presente una action nella request'
      }
  }
}

export default callLocalApi
