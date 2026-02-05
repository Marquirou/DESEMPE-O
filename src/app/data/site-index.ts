export type SiteItemType = 'pagina' | 'seccion';

export type SiteItem = {
  id: string;
  tittle: string;
  description: string;
  path: string;
  type: SiteItemType;
  section: string;
  keywords: string[];
  otro?: String;

};

export const SITE_INDEX: SiteItem[] = 
[
    {
        id: 'Inicio',
        tittle: 'Inicio',
        description: 'Página principal del sitio de prácticas',
        path: '/',
        type: 'pagina',
        section: 'Estructura del sitio',
        keywords: ['Inicio', 'home', 'principal', 'estructura'],
        otro: "asdasd"
    },

    {
        id: 'elementos',
        tittle: 'Elementos del sitio',
        description: 'Identifica los elementos que componen un sitio web',
        path: '/elementos',
        type: 'pagina',
        section: 'Estructura del sitio',
        keywords: ['elementos', 'sitio', 'header', 'footer', 'main', 'layout'],
    },

    {
        id: 'menu',
        tittle: 'Menu',
        description: 'Elementos principales del menú web y su utilidad',
        path: '/menu',
        type: 'pagina',
        section: 'Navegación',
        keywords: ['menu', 'navegacion', 'navbar', 'links', 'persistente'],
    },

    {
        id: 'breadcrumbs',
        tittle: 'Breadcrumbs',
        description: 'Describe el funcionamiento y utilidad de los breadcrumbs',
        path: '/breadcrumbs',
        type: 'pagina',
        section: 'Navegación',
        keywords: ['breadcrumbs', 'migas', 'ruta', 'navegacion', 'ux'],
    },

    {
        id: 'mapa',
        tittle: 'Mapa del sitio',
        description: 'Diseño del mapa del sitio y relación con la navegación',
        path: '/mapa-sitio',
        type: 'pagina',
        section: 'Estructura del sitio',
        keywords: ['mapa', 'sitio', 'estructura', 'sitemap', 'rutas'],
    },

    {
        id: 'error404',
        tittle: 'Error 404',
        description: 'Página para rutas no existentes (404)',
        path: '/no-existe',
        type: 'seccion',
        section: 'Errores',
        keywords: ['error', '404', 'no encontrado', 'ruta'],
    }


];