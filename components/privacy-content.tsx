import { Header } from './header';
import { Footer } from './footer';
import { homePath, type Locale } from '@/lib/i18n';

type Section = { title: string; paragraphs?: string[]; items?: string[]; after?: string };

const content: Record<Locale, { back: string; title: string; updated: string; intro: string; sections: Section[]; contactName: string; contactEmail: string; contactPlace: string }> = {
  en: {
    back: 'Back to CrossDock', title: 'Privacy Policy', updated: 'Last updated: November 29, 2026',
    intro: 'At CrossDock AI (“we”) we look after the personal data we handle when providing our trip and proof-of-delivery tracking service to carriers in Colombia. This policy follows Law 1581 of 2012 and Decree 1377 of 2013.',
    sections: [
      { title: '1. What data we collect', items: [
        'Clients and users: name, email, phone and company.',
        'Drivers: name, mobile number and the information of the trips assigned to them.',
        'Operations: the vehicle’s GPS location, trip statuses, proof-of-delivery documents and messages or calls about the trip.',
        'Use of the site: basic technical data (browser, IP address, essential cookies).',
      ] },
      { title: '2. What we use it for', items: [
        'Providing the service: tracking trips, contacting drivers and handling proofs of delivery.',
        'Giving support and communicating with our clients.',
        'Improving and protecting the platform.',
      ], after: 'We do not sell your personal data.' },
      { title: '3. Who we share it with', paragraphs: ['Only with the providers we need to operate (hosting, messaging, telephony and satellite tracking), under confidentiality obligations, or with authorities when the law requires it.'] },
      { title: '4. Security', paragraphs: ['We encrypt credentials, keep each carrier’s information separate and limit access to authorized staff.'] },
      { title: '5. Retention', paragraphs: ['We keep data for as long as the business relationship lasts and for the time the law requires.'] },
      { title: '6. Your rights', paragraphs: ['You can access, update, correct and delete your data, and revoke your authorization, by writing to the contact email below. You can also go to the Superintendence of Industry and Commerce (SIC).'] },
      { title: '7. Changes', paragraphs: ['If we change this policy, we will publish the new version on this page.'] },
    ],
    contactName: '8. Contact',
    contactEmail: 'marcos@cross-dock.ai', contactPlace: 'Colombia',
  },
  es: {
    back: 'Volver a CrossDock', title: 'Política de privacidad', updated: 'Última actualización: 29 de noviembre de 2026',
    intro: 'En CrossDock AI («nosotros») cuidamos los datos personales que tratamos al prestar nuestro servicio de seguimiento de viajes y cumplidos para transportadoras en Colombia. Esta política sigue la Ley 1581 de 2012 y el Decreto 1377 de 2013.',
    sections: [
      { title: '1. Qué datos recopilamos', items: [
        'Clientes y usuarios: nombre, correo, teléfono y empresa.',
        'Conductores: nombre, número de celular y la información de los viajes asignados.',
        'Operación: ubicación GPS del vehículo, estados del viaje, documentos de cumplido y mensajes o llamadas sobre el viaje.',
        'Uso del sitio: datos técnicos básicos (navegador, IP, cookies esenciales).',
      ] },
      { title: '2. Para qué los usamos', items: [
        'Prestar el servicio: seguir viajes, contactar conductores y gestionar cumplidos.',
        'Dar soporte y comunicarnos con nuestros clientes.',
        'Mejorar y proteger la plataforma.',
      ], after: 'No vendemos tus datos personales.' },
      { title: '3. Con quién los compartimos', paragraphs: ['Solo con los proveedores que necesitamos para operar (alojamiento, mensajería, telefonía y rastreo satelital), bajo obligaciones de confidencialidad, o con las autoridades cuando la ley lo exija.'] },
      { title: '4. Seguridad', paragraphs: ['Ciframos las credenciales, separamos la información de cada transportadora y limitamos el acceso al personal autorizado.'] },
      { title: '5. Conservación', paragraphs: ['Guardamos los datos mientras dure la relación comercial y el tiempo que exija la ley.'] },
      { title: '6. Tus derechos', paragraphs: ['Puedes conocer, actualizar, rectificar y suprimir tus datos, y revocar tu autorización, escribiéndonos al correo de contacto de abajo. También puedes acudir a la Superintendencia de Industria y Comercio.'] },
      { title: '7. Cambios', paragraphs: ['Si cambiamos esta política, publicaremos la nueva versión en esta página.'] },
    ],
    contactName: '8. Contacto',
    contactEmail: 'marcos@cross-dock.ai', contactPlace: 'Colombia',
  },
};

export function PrivacyContent({ locale }: { locale: Locale }) {
  const c = content[locale];
  return <><Header locale={locale} /><main id="main" className="container privacy-page">
    <a href={homePath(locale)} className="text-link">← {c.back}</a>
    <h1>{c.title}</h1>
    <p className="privacy-updated">{c.updated}</p>
    <p>{c.intro}</p>
    {c.sections.map(section => <section key={section.title}>
      <h2>{section.title}</h2>
      {section.paragraphs?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      {section.items ? <ul className="privacy-list">{section.items.map(item => <li key={item}>{item}</li>)}</ul> : null}
      {section.after ? <p>{section.after}</p> : null}
    </section>)}
    <section>
      <h2>{c.contactName}</h2>
      <p>CrossDock AI · <a href={`mailto:${c.contactEmail}`}>{c.contactEmail}</a> · {c.contactPlace}</p>
    </section>
  </main><Footer locale={locale} /></>;
}
