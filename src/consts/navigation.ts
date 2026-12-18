// src/consts/navigation.ts
import type { NavItem } from '@/types/navigation';

const NAV_ITEMS: NavItem[] = [
  {
    type: 'link',
    label: 'Inicio',
    href: '/',
    icon: 'Home',
  },
  {
    type: 'link',
    label: 'Noticias',
    href: 'https://blog.unag.edu.hn',
    icon: 'Newspaper',
  },
  {
    type: 'dropdown',
    label: 'Acerca',
    icon: 'Info',
    children: [
      { type: 'link', label: 'Misión y Visión', href: '/acerca/mision-y-vision', icon: 'Target', description: 'Lo que guía a la universidad' },
      { type: 'link', label: 'Historia', href: '/acerca/historia/', icon: 'History', description: 'Desde los inicios hasta hoy' },
      { type: 'link', label: 'Normativas', href: '/acerca/normativas', icon: 'Scale', description: 'Reglamentos y normas vigentes' },
    ],
  },
  {
    type: 'dropdown',
    label: 'Organización',
    icon: 'Building2',
    children: [
      {
        type: 'group',
        title: 'Rectoría',
        children: [
          { type: 'link', label: 'Rector', href: '/organizacion/rectoria/rector', icon: 'UserRound' },
          { type: 'link', label: 'Unidad de Transparencia', href: '/organizacion/rectoria/unidad-de-transparencia', icon: 'Eye' },
          { type: 'link', label: 'Unidad de Género', href: '/organizacion/rectoria/unidad-de-genero/', icon: 'Users' },
          { type: 'link', label: 'Comisionado Universitario de Derechos Humanos', href: '/organizacion/rectoria/comisionado-universitario-de-derechos-humanos/', icon: 'HeartHandshake' },
          { type: 'link', label: 'Asesoría Legal', href: '/organizacion/rectoria/asesoria-legal/', icon: 'Scale' },
          { type: 'link', label: 'SEPEG', href: '/organizacion/rectoria/sepeg/', icon: 'ChartNoAxesCombined', description: 'Planificación y Evaluación de la Gestión' },
          { type: 'link', label: 'SETIC', href: 'https://setic.unag.edu.hn', target: '_blank', icon: 'Cpu' },
          { type: 'link', label: 'SEAPI', href: '/organizacion/rectoria/seapi/', icon: 'HardHat', description: 'Administración de Proyectos e Infraestructura' },
        ],
      },
      {
        type: 'group',
        title: 'Vicerrectorías',
        children: [
          { type: 'link', label: 'Vicerrectoría Académica', href: '/organizacion/vicerrectorias/vicerrectoria-academica/', icon: 'GraduationCap' },
          { type: 'link', label: 'Vicerrectoría de Internacionalización', href: 'https://vri.unag.edu.hn/', target: '_blank', icon: 'Globe' },
          { type: 'link', label: 'Vicerrectoría de Vida Estudiantil', href: 'https://vve.unag.edu.hn/', target: '_blank', icon: 'Backpack' },
        ],
      },
      { type: 'link', label: 'Secretaría General', href: '/organizacion/secretaria-general/', icon: 'Stamp' },
      {
        type: 'group',
        title: 'Facultades',
        children: [
          { type: 'link', label: 'Facultad de Ciencias', href: '/organizacion/facultades/facultad-de-ciencias/', icon: 'Atom' },
          { type: 'link', label: 'Facultad de Ciencias Agrarias', href: '/organizacion/facultades/facultad-de-ciencias-agrarias/', icon: 'Wheat' },
          { type: 'link', label: 'Facultad de Ciencias de la Tierra y la Conservación', href: '/organizacion/facultades/facultad-de-ciencias-de-la-tierra-y-la-conservacion/', icon: 'Mountain' },
          { type: 'link', label: 'Facultad de Ciencias Tecnológicas', href: '/organizacion/facultades/facultad-de-ciencias-tecnologicas/', icon: 'FlaskConical' },
          { type: 'link', label: 'Facultad de Medicina Veterinaria y Zootecnia', href: '/organizacion/facultades/facultad-de-medicina-veterinaria-y-zootecnia/', icon: 'PawPrint' },
          { type: 'link', label: 'Facultad de Ciencias Económicas y Administrativas', href: '/organizacion/facultades/facultad-de-ciencias-economicas-y-administrativas/', icon: 'ChartPie' },
        ],
      },
      {
        type: 'group',
        title: 'Direcciones Académicas',
        children: [
          { type: 'link', label: 'Sistema de Docencia e Innovación Educativa', href: 'https://dasdie.unag.edu.hn/', target: '_blank', icon: 'Lightbulb' },
          { type: 'link', label: 'Sistema de Admisión', href: '/organizacion/direcciones-academicas/sistema-de-admision/', icon: 'UserPlus' },
          { type: 'link', label: 'Sistema de Autoevaluación para la Acreditación de la Calidad Educativa', href: 'https://dasaace.unag.edu.hn/', target: '_blank', icon: 'BadgeCheck' },
          { type: 'link', label: 'Sistema Académico de Cultura, Artes y Deportes', href: '/organizacion/direcciones-academicas/sistema-academico-de-cultura-artes-y-deportes/', icon: 'Palette' },
          { type: 'link', label: 'Sistema de Investigación y Postgrado', href: '/organizacion/direcciones-academicas/sistema-de-investigacion-y-posgrado/', icon: 'Microscope' },
          { type: 'link', label: 'Sistema de Vinculación Universidad Sociedad', href: '/organizacion/direcciones-academicas/sistema-de-vinculacion-universidad-sociedad/', icon: 'Handshake' },
        ],
      },
      {
        type: 'group',
        title: 'Sedes Regionales',
        children: [
          { type: 'link', label: 'Comayagua', href: '/organizacion/sedes-regionales/comayagua/', icon: 'MapPin' },
          { type: 'link', label: 'Tomalá', href: '/organizacion/sedes-regionales/tomala/', icon: 'MapPin' },
          { type: 'link', label: 'Mistruck', href: '/organizacion/sedes-regionales/mistruck/', icon: 'MapPin' },
        ],
      },
      { type: 'link', label: 'Organigrama', href: 'https://sys.unag.edu.hn/organigrama_unag', icon: 'Network' },
    ],
  },
  {
    type: 'dropdown',
    label: 'Plataformas',
    icon: 'Server',
    children: [
      { type: 'link', label: 'Ingresar ERP', href: 'https://erp.unag.edu.hn/', target: '_blank', icon: 'LayoutDashboard' },
      { type: 'link', label: 'SysUNAG', href: 'https://sys.unag.edu.hn/login', target: '_blank', icon: 'MonitorCog' },
      { type: 'link', label: 'Sistema de Graduados', href: 'https://sys.unag.edu.hn/login_graduados', target: '_blank', icon: 'GraduationCap' },
      { type: 'link', label: 'Campus Virtual', href: 'https://moodle.unag.edu.hn', target: '_blank', icon: 'Laptop' },
      { type: 'link', label: 'Sistema de Educación a Distancia', href: 'https://sed.unag.edu.hn/', target: '_blank', icon: 'Wifi' },
    ],
  },
  {
    type: 'carreras',
    label: 'Carreras',
    icon: 'GraduationCap',
  },
  {
    type: 'dropdown',
    label: 'Biblioteca',
    icon: 'BookOpen',
    children: [
      { type: 'link', label: 'Editorial', href: 'https://editorial.unag.edu.hn/', target: '_blank', icon: 'BookOpenText', description: 'Publicaciones de la universidad' },
      { type: 'link', label: 'Portal', href: 'https://biblioteca-catalogo.unag.edu.hn/', icon: 'LibraryBig', description: 'Catálogo de la biblioteca' },
      { type: 'link', label: 'Recursos Descargables', href: '/recursos-descargables', icon: 'Download', description: 'Presentaciones y material de apoyo' },
    ],
  },
  {
    type: 'dropdown',
    label: 'Transparencias',
    icon: 'Eye',
    children: [
      { type: 'link', label: 'Portal IAIP', href: 'https://portalunico.iaip.gob.hn/#/portal=371', icon: 'Eye', description: 'Información pública de la UNAG' },
      { type: 'link', label: 'SIELHO IAIP', href: 'https://sielho.iaip.gob.hn/solicitud/solicitante/registrar/', icon: 'FileSearch', description: 'Solicitudes de información pública' },
    ],
  },
  {
    type: 'dropdown',
    label: 'Admisión',
    icon: 'UserPlus',
    children: [
      { type: 'link', label: 'Procesos de Admisión', href: '/admisiones/procesos-de-admision', icon: 'CalendarDays', description: 'Fechas y pasos para ingresar' },
      { type: 'link', label: 'Etapas del Proceso de Admisión', href: '/admisiones/etapas-del-proceso-de-admision/', icon: 'ListChecks', description: 'Cada etapa, con sus enlaces' },
      { type: 'link', label: 'Validación de Pago', href: '/admisiones/validacion-de-pago', icon: 'ReceiptText', description: 'Paga tu derecho a la prueba' },
      { type: 'link', label: 'Instrucciones para el Día de la Prueba', href: '/admisiones/normativas-prueba-de-admision', icon: 'ClipboardPen', description: 'Normas de la prueba de admisión' },
      { type: 'link', label: 'Requisitos', href: '/admisiones/requisitos/', icon: 'FileCheck', description: 'Documentos que necesitas' },
      { type: 'link', label: 'Preguntas Frecuentes', href: '/admisiones/preguntas-frecuentes', icon: 'MessageCircleQuestionMark', description: 'Respuestas sobre la admisión' },
    ],
  },
  {
    type: 'dropdown',
    label: 'COCOIN',
    title: 'Control Interno Institucional',
    icon: 'FlaskConical',
    children: [
      { type: 'link', label: 'Componentes', href: '/cocoin/', icon: 'ShieldCheck', description: 'Documentos de control interno' },
      { type: 'link', label: 'ONADICI', href: 'https://www.onadici.gob.hn/', icon: 'Landmark' },
    ],
  },
  {
    type: 'dropdown',
    label: 'CGU',
    title: 'Comisión para la Gestión Universitaria',
    icon: 'Award',
    children: [
      { type: 'link', label: 'Actas de Reuniones', href: '/comision-para-la-gestion-universitaria/actas-de-reuniones', icon: 'ScrollText', description: 'Temas y decisiones de cada sesión' },
      { type: 'link', label: 'Decreto No. 9-2026', href: '/documents/cgu/decreto-cgu-2026.pdf', icon: 'FileText', description: 'Documento en PDF' },
    ],
  },
  {
    type: 'dropdown',
    label: 'JDU',
    title: 'Junta de Dirección Universitaria',
    icon: 'Landmark',
    children: [
      { type: 'link', label: 'Acerca de', href: '/organizacion/junta-de-direccion-universitaria/', icon: 'Landmark', description: 'Quiénes integran la junta' },
      { type: 'link', label: 'Actas de Reuniones', href: '/junta-de-direccion-universitaria/actas-de-reuniones', icon: 'ScrollText', description: 'Temas y decisiones de cada sesión' },
    ],
  },
];

export default NAV_ITEMS;
