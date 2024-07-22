import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/__docusaurus/debug',
    component: ComponentCreator('/__docusaurus/debug', '5ff'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/config',
    component: ComponentCreator('/__docusaurus/debug/config', '5ba'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/content',
    component: ComponentCreator('/__docusaurus/debug/content', 'a2b'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/globalData',
    component: ComponentCreator('/__docusaurus/debug/globalData', 'c3c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/metadata',
    component: ComponentCreator('/__docusaurus/debug/metadata', '156'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/registry',
    component: ComponentCreator('/__docusaurus/debug/registry', '88c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/routes',
    component: ComponentCreator('/__docusaurus/debug/routes', '000'),
    exact: true
  },
  {
    path: '/search',
    component: ComponentCreator('/search', '822'),
    exact: true
  },
  {
    path: '/',
    component: ComponentCreator('/', '007'),
    routes: [
      {
        path: '/',
        component: ComponentCreator('/', '06c'),
        routes: [
          {
            path: '/',
            component: ComponentCreator('/', '9cf'),
            routes: [
              {
                path: '/Asistencial/',
                component: ComponentCreator('/Asistencial/', 'b2b'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Asistencial/Historia Clinica/Alertas',
                component: ComponentCreator('/Asistencial/Historia Clinica/Alertas', 'f6d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Asistencial/Historia Clinica/Anamnesis',
                component: ComponentCreator('/Asistencial/Historia Clinica/Anamnesis', '2fe'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Asistencial/Historia Clinica/Antecedentes',
                component: ComponentCreator('/Asistencial/Historia Clinica/Antecedentes', '4bd'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Asistencial/Historia Clinica/Conducta',
                component: ComponentCreator('/Asistencial/Historia Clinica/Conducta', '6c2'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Asistencial/Historia Clinica/Configuración de Programa',
                component: ComponentCreator('/Asistencial/Historia Clinica/Configuración de Programa', '6e4'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Asistencial/Historia Clinica/Ejemplos',
                component: ComponentCreator('/Asistencial/Historia Clinica/Ejemplos', 'a57'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Asistencial/Historia Clinica/Hábitos de Gestion de Riesgo',
                component: ComponentCreator('/Asistencial/Historia Clinica/Hábitos de Gestion de Riesgo', 'b0d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Asistencial/Historia Clinica/Impresión Diagnostica',
                component: ComponentCreator('/Asistencial/Historia Clinica/Impresión Diagnostica', '499'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Asistencial/Historia Clinica/Paraclinicos',
                component: ComponentCreator('/Asistencial/Historia Clinica/Paraclinicos', 'ebc'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Asistencial/Historia Clinica/PromocionYMantenimiento/Adolecencia',
                component: ComponentCreator('/Asistencial/Historia Clinica/PromocionYMantenimiento/Adolecencia', '193'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Asistencial/Historia Clinica/PromocionYMantenimiento/Infancia',
                component: ComponentCreator('/Asistencial/Historia Clinica/PromocionYMantenimiento/Infancia', '963'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Asistencial/Historia Clinica/PromocionYMantenimiento/Primera Infancia',
                component: ComponentCreator('/Asistencial/Historia Clinica/PromocionYMantenimiento/Primera Infancia', '537'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Asistencial/Historia Clinica/PromocionYMantenimiento/Promoción y Mantenimiento',
                component: ComponentCreator('/Asistencial/Historia Clinica/PromocionYMantenimiento/Promoción y Mantenimiento', '34f'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Asistencial/Historia Clinica/Revisión por Sistemas y Examén Fisico',
                component: ComponentCreator('/Asistencial/Historia Clinica/Revisión por Sistemas y Examén Fisico', '767'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Asistencial/Historia Clinica/Seleccion de programas',
                component: ComponentCreator('/Asistencial/Historia Clinica/Seleccion de programas', '5a2'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Asistencial/Reimpresion HC',
                component: ComponentCreator('/Asistencial/Reimpresion HC', '9e5'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Atención al usuario/Acceso',
                component: ComponentCreator('/Atención al usuario/Acceso', 'f1d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Atención al usuario/Ordenamiento',
                component: ComponentCreator('/Atención al usuario/Ordenamiento', '9af'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/category/atención-al-usuario',
                component: ComponentCreator('/category/atención-al-usuario', 'd66'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/category/configuración',
                component: ComponentCreator('/category/configuración', '874'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/category/historia-clinica',
                component: ComponentCreator('/category/historia-clinica', 'f08'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/category/historia-clinica-1',
                component: ComponentCreator('/category/historia-clinica-1', 'df7'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Configuración/Cargue de consulta no presencial',
                component: ComponentCreator('/Configuración/Cargue de consulta no presencial', '986'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Configuración/Cargue Poblacion',
                component: ComponentCreator('/Configuración/Cargue Poblacion', 'a67'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Configuración/Contratos',
                component: ComponentCreator('/Configuración/Contratos', 'db5'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Configuración/Cups',
                component: ComponentCreator('/Configuración/Cups', 'fc2'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Configuración/Eps',
                component: ComponentCreator('/Configuración/Eps', 'f64'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Configuración/Medicamentos',
                component: ComponentCreator('/Configuración/Medicamentos', '22f'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Configuración/Parametrización CUPS Tiempos',
                component: ComponentCreator('/Configuración/Parametrización CUPS Tiempos', 'a7f'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Configuración/Poblacion',
                component: ComponentCreator('/Configuración/Poblacion', '9f8'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Configuración/Profesionales',
                component: ComponentCreator('/Configuración/Profesionales', 'f68'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Configuración/Red Prestadores',
                component: ComponentCreator('/Configuración/Red Prestadores', '34a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Configuración/Resoluciones',
                component: ComponentCreator('/Configuración/Resoluciones', 'fa2'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Configuración/Sectores Ciudades',
                component: ComponentCreator('/Configuración/Sectores Ciudades', '049'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Configuración/Sectores Prestador',
                component: ComponentCreator('/Configuración/Sectores Prestador', '2b5'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Configuración/Sectores Sede',
                component: ComponentCreator('/Configuración/Sectores Sede', 'e46'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Configuración/Sede',
                component: ComponentCreator('/Configuración/Sede', 'a51'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Configuración/Vademecum',
                component: ComponentCreator('/Configuración/Vademecum', '7f3'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/',
                component: ComponentCreator('/', 'fc9'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
