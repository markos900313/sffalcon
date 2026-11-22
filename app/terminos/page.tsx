"use client";

import React from "react";
import LegalLayout from "@/components/LegalLayout";

const sections = [
    {
        num: "01",
        title: "Objeto del servicio y alcance de la plataforma",
        content: `SFFALCON es una iniciativa de desarrollo de software, diseño web y servicios digitales con sede en España, operada por Marco Antonio Falcón Hernández. Ofrece servicios de desarrollo de software, plataformas SaaS, sistemas de gestión empresarial (como la suite SFFALCON AMS), integraciones con inteligencia artificial, conexiones cloud (incluyendo autenticación con Microsoft Entra ID y Microsoft Graph) y consultoría digital.

El acceso, uso de este sitio web, inicio de sesión a través de nuestras aplicaciones e integraciones, o la contratación de cualquiera de nuestros servicios, implica la aceptación plena y sin reservas de los presentes Términos y Condiciones. Si no está de acuerdo con alguno de ellos, debe abstenerse de utilizar nuestras aplicaciones o contratar nuestros servicios.`,
    },
    {
        num: "02",
        title: "Condiciones de contratación y uso de software",
        content: `Los proyectos y licencias de uso de software se formalizan mediante propuesta, acuerdo de servicio o registro autorizado en la plataforma. 

SFFALCON se compromete a entregar los servicios y mantener la operatividad de sus sistemas con los más altos estándares técnicos y de disponibilidad. En servicios de desarrollo a medida, los plazos de entrega pactados comenzarán una vez el cliente proporcione los accesos, especificaciones y materiales indispensables.

El cliente se compromete a hacer un uso lícito y legítimo del software y las integraciones proporcionadas, respetando los derechos de terceros y la legislación vigente.`,
    },
    {
        num: "03",
        title: "Precios, suscripciones y facturación",
        content: `Los precios indicados en las propuestas o tarifas de suscripción se expresan en euros (€) o en la moneda pactada en el contrato y no incluyen los impuestos aplicables (como el IVA según la legislación fiscal vigente), salvo que se indique expresamente lo contrario.

En proyectos a medida, la modalidad de pago habitual es del 50% al inicio y 50% a la entrega y validación final. En servicios SaaS o licencias de uso, los pagos se gestionan por periodos adelantados según el plan contratado.`,
    },
    {
        num: "04",
        title: "Propiedad intelectual y licencias",
        content: `En proyectos de desarrollo a medida abonados en su totalidad, la propiedad sobre el código entregado y contenidos desarrollados específicamente para el cliente se transmite al mismo según los términos del contrato respectivo.

En productos propios, plataformas SaaS y la suite SFFALCON AMS, SFFALCON conserva todos los derechos de propiedad intelectual, marcas, código base y patentes, concediendo al cliente una licencia de uso no exclusiva, intransferible y revocable durante la vigencia del servicio contratado.`,
    },
    {
        num: "05",
        title: "Seguridad, credenciales y aplicaciones multi-inquilino (Microsoft Entra ID)",
        content: `Para servicios y aplicaciones que operan en modalidad multi-inquilino (*multi-tenant*) integrados con Microsoft Entra ID:

— El cliente y su administrador de organización son los únicos responsables de gestionar los consentimientos, permisos y altas/bajas de usuarios en su propio inquilino de Microsoft 365 / Entra ID.
— Las aplicaciones de SFFALCON utilizan exclusivamente flujos de autorización delegados OAuth 2.0 y OpenID Connect oficiales de Microsoft.
— SFFALCON no solicita, no recibe y jamás almacena las contraseñas de las cuentas de Microsoft de los usuarios o clientes.
— Cada parte responderá del mantenimiento de la confidencialidad de sus propias claves de acceso y certificados.`,
    },
    {
        num: "06",
        title: "Limitación de responsabilidad y disponibilidad",
        content: `SFFALCON implementa medidas de alta disponibilidad y seguridad, pero no puede garantizar la ausencia total de interrupciones causadas por fallos de red externos, incidencias de proveedores cloud globales (Microsoft, AWS, etc.) o causas de fuerza mayor.

SFFALCON no se hace responsable de daños indirectos, pérdida de negocio o datos derivados de configuraciones erróneas por parte del cliente en sus propios paneles de administración o servicios externos.`,
    },
    {
        num: "07",
        title: "Contacto, legislación aplicable y resolución de controversias",
        content: `Los presentes Términos y Condiciones se rigen por la legislación española y europea aplicable.

Para cualquier consulta técnica, aclaración de términos o soporte administrativo, el usuario o cliente puede comunicarse mediante:
— Correo electrónico principal: admin@sffalcon.com
— Correo alternativo / soporte: areadigitalstudio@hotmail.com
— Web: www.sffalcon.com

Las partes acuerdan intentar resolver cualquier disputa de forma amistosa y de buena fe antes de iniciar acciones legales, sometiéndose, en caso de litigio, a los juzgados y tribunales competentes de España con renuncia a cualquier otro fuero que pudiera corresponderles.`,
    },
];

export default function TerminosPage() {
    return (
        <LegalLayout
            active="legal"
            title="Términos y"
            subtitle="Condiciones"
            lastUpdated="noviembre 2026"
            badgeTitle="Marco Legal y de Servicios Cloud"
            badgeContent="Estos términos y condiciones rigen la relación comercial y el uso seguro de software, plataformas SaaS e integraciones entre SFFALCON y sus clientes."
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
