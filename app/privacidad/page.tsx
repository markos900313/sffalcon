"use client";

import React from "react";
import LegalLayout from "@/components/LegalLayout";

const sections = [
    {
        num: "01",
        title: "Responsable del tratamiento",
        content: `El responsable del tratamiento de sus datos personales es:

— Nombre: Marco Antonio Falcón Hernández
— Marca comercial: SFFALCON / SFFALCON AMS
— Correo electrónico principal: admin@sffalcon.com
— Correo electrónico alternativo: areadigitalstudio@hotmail.com
— Web: www.sffalcon.com
— País: España

SFFALCON se compromete a tratar sus datos personales con total transparencia, en estricto cumplimiento del Reglamento (UE) 2016/679 del Parlamento Europeo (RGPD) y la Ley Orgánica 3/2018, de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD).`,
    },
    {
        num: "02",
        title: "Datos que recopilamos",
        content: `SFFALCON solo recopila los datos estrictamente necesarios para prestar sus servicios y operar sus aplicaciones web y plataformas SaaS. Los datos que podemos recopilar son:

— Nombre y apellidos
— Dirección de correo electrónico
— Número de teléfono
— Información sobre su negocio y organización (nombre, sector, necesidades)
— Identificadores técnicos de inicio de sesión e integraciones seguras (tokens de autenticación OAuth 2.0 / OpenID Connect a través de proveedores como Microsoft Entra ID)
— Datos de navegación básicos y registros técnicos de seguridad estrictamente necesarios

No recopilamos datos sensibles (ideología, salud, religión, etc.) ni datos de menores de 14 años. Jamás tenemos acceso ni almacenamos las contraseñas de sus cuentas personales o corporativas de Microsoft. No realizamos perfilado automatizado ni decisiones automatizadas con efectos jurídicos sobre los usuarios.`,
    },
    {
        num: "03",
        title: "Finalidad del tratamiento",
        content: `Sus datos se utilizan exclusivamente para las siguientes finalidades legítimas:

— Autenticar usuarios y gestionar el acceso a plataformas SaaS y paneles de administración (incluyendo SFFALCON AMS e integraciones con Microsoft Entra ID)
— Responder a sus consultas, solicitudes de soporte técnico y peticiones de información
— Gestionar la relación contractual y técnica derivada de proyectos y servicios contratados
— Comunicaciones operativas relacionadas con servicios y proyectos en curso
— Cumplir con obligaciones legales, técnicas y fiscales aplicables

No vendemos ni cedemos sus datos a terceros ni los utilizamos para envío de publicidad ajena sin su consentimiento previo expreso.`,
    },
    {
        num: "04",
        title: "Base legal del tratamiento",
        content: `El tratamiento de sus datos se ampara en las siguientes bases legales reconocidas por el RGPD:

— Consentimiento: cuando usted nos contacta voluntariamente o autoriza el acceso a aplicaciones e integraciones.
— Ejecución de contrato y prestación de servicios: cuando existe una relación contractual o uso activo de nuestras plataformas y herramientas de software.
— Obligación legal: cuando el tratamiento sea necesario para cumplir con normativas contables, fiscales o legales aplicables en España y la Unión Europea.

Puede retirar su consentimiento en cualquier momento sin que ello afecte a la licitud del tratamiento previo a su retirada.`,
    },
    {
        num: "05",
        title: "Conservación de datos",
        content: `Sus datos personales se conservarán durante el tiempo estrictamente necesario para cumplir con las finalidades para las que fueron recogidos:

— Datos de contacto y soporte: hasta que solicite su supresión o transcurran 3 años desde el último contacto activo.
— Datos contractuales y de facturación: durante la vigencia del servicio y los plazos legales posteriores exigidos por la legislación española (generalmente 5 años).
— Tokens de sesión e integraciones API: mientras la integración permanezca activa por decisión del cliente o administrador del inquilino, pudiendo ser revocada en cualquier instante.

Transcurridos dichos plazos, los datos serán eliminados o anonimizados de forma segura mediante procedimientos de borrado irrecuperable.`,
    },
    {
        num: "06",
        title: "Derechos del usuario",
        content: `Conforme al RGPD, usted tiene derecho a:

— Acceso: conocer qué datos personales tratamos sobre usted.
— Rectificación: solicitar la corrección de datos inexactos o incompletos.
— Supresión ("derecho al olvido"): solicitar la eliminación de sus datos personales.
— Oposición: oponerse al tratamiento de sus datos en cualquier momento.
— Portabilidad: recibir sus datos en un formato estructurado, transparente y de uso común.
— Limitación: solicitar la suspensión temporal del tratamiento en los supuestos legalmente previstos.

Para ejercer cualquiera de estos derechos, puede enviar un correo electrónico a admin@sffalcon.com con copia o alternativa a areadigitalstudio@hotmail.com, indicando el derecho que desea ejercer y acreditando su identidad. Responderemos en el plazo máximo legal de un mes.

Asimismo, tiene derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (aepd.es) si considera vulnerados sus derechos.`,
    },
    {
        num: "07",
        title: "Seguridad de la información e integraciones Cloud (Microsoft Entra ID)",
        content: `SFFALCON aplica medidas técnicas y organizativas de vanguardia para garantizar la confidencialidad, integridad y disponibilidad de la información:

— Cifrado en tránsito mediante protocolos seguros HTTPS / TLS 1.3 de extremo a extremo.
— Cifrado de credenciales y secretos de aplicación en reposo bajo estrictos controles de acceso.
— Integraciones delegadas bajo el estándar OAuth 2.0 y OpenID Connect para Microsoft Entra ID: el usuario se autentica directamente en la infraestructura oficial de Microsoft, sin que SFFALCON almacene contraseñas en ningún momento.
— Aplicación rigurosa del principio de privilegio mínimo (Least Privilege) en alcances de API y roles multiinquilino.
— Monitorización continua, copias de seguridad periódicas y entornos aislados para evitar accesos no autorizados o fugas de datos.`,
    },
    {
        num: "08",
        title: "Contacto y atención de soporte",
        content: `Para cualquier consulta, soporte técnico, aclaración sobre seguridad o reclamación relacionada con la privacidad de sus datos, puede contactar con nosotros a través de:

— Correo principal: admin@sffalcon.com
— Correo alternativo / soporte: areadigitalstudio@hotmail.com
— Web oficial: www.sffalcon.com
— Ubicación: España

Nos comprometemos a responder en un plazo máximo de 24 a 48 horas laborables con la máxima diligencia profesional y confidencialidad.`,
    },
];

export default function PrivacidadPage() {
    return (
        <LegalLayout
            active="privacidad"
            title="Política de"
            subtitle="Privacidad"
            lastUpdated="noviembre 2026"
            badgeTitle="Cumplimiento RGPD y Seguridad Cloud"
            badgeContent="Esta política cumple con el Reglamento General de Protección de Datos (UE) 2016/679, la LOPDGDD y los estándares de seguridad de autenticación multiinquilino (Microsoft Entra ID)."
        >
            <div className="space-y-12">
                {sections.map((s) => (
                    <div
                        key={s.num}
                        className="group relative"
                    >
                        <span className="text-7xl font-black text-slate-200/50 absolute -top-10 left-0 -z-10 select-none">
                            {s.num}
                        </span>
                        <div className="bg-white border border-slate-100 rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 mt-4">
                            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                                {s.title}
                            </h2>
                            <div className="text-slate-600 text-sm leading-relaxed space-y-4 font-medium opacity-90">
                                {s.content.split("\n\n").map((para, i) => (
                                    <p key={i} className="whitespace-pre-line">
                                        {para}
                                    </p>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </LegalLayout>
    );
}
