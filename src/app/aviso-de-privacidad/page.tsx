// BORRADOR: requiere revisión legal y datos del cliente
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Boton } from "@/components/Boton";
import { Contenedor } from "@/components/ui";
import { DIRECCION, EMAIL } from "@/lib/contacto";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description:
    "Aviso de privacidad de LYNX: qué datos recabamos en nuestros formularios, para qué los usamos, con quién los compartimos y cómo ejercer sus derechos ARCO.",
  alternates: { canonical: "/aviso-de-privacidad" },
  robots: { index: false, follow: true },
};

function Pendiente({ children }: { children: string }) {
  return (
    <mark className="rounded-full border border-dashed border-quirofano/50 bg-bruma/60 px-2.5 py-0.5 text-[15px] font-medium text-quirofano-oscuro">
      [{children}]
    </mark>
  );
}

function Seccion({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="seccion">
      <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] font-semibold leading-[1.1] tracking-[-0.02em]">{titulo}</h2>
      <div className="mt-4 space-y-4 text-lg text-grafito-suave">{children}</div>
    </section>
  );
}

const LISTA = "list-disc pl-6 space-y-2";
const ENLACE = "underline underline-offset-4";

export default function AvisoDePrivacidad() {
  return (
    <Contenedor className="inicio-pagina pb-8">
      <div className="max-w-[44rem]">
        <h1 className="text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
          Aviso de privacidad
        </h1>
        <p className="mt-4 text-[15px] text-grafito-suave">Última actualización: 14 de diciembre de 2026</p>

        <p className="mt-8 rounded-cove bg-blanco p-6 text-base text-grafito-suave">
          Borrador en revisión. Los datos marcados entre corchetes están pendientes de confirmar con LYNX y
          este texto requiere revisión legal antes de su publicación definitiva.
        </p>

        <Seccion titulo="1. Quién es el responsable de sus datos">
          <p>
            <Pendiente>Razón social pendiente</Pendiente>, que opera bajo el nombre comercial LYNX (el
            responsable), con RFC <Pendiente>RFC pendiente</Pendiente> y domicilio legal en{" "}
            <Pendiente>Domicilio legal pendiente</Pendiente>, es responsable del tratamiento de sus datos
            personales, conforme a la Ley Federal de Protección de Datos Personales en Posesión de los
            Particulares (LFPDPPP).
          </p>
          <p>
            Oficinas comerciales: {DIRECCION.join(", ")}. Correo de contacto:{" "}
            <a href={`mailto:${EMAIL}`} className={ENLACE}>{EMAIL}</a>.
          </p>
        </Seccion>

        <Seccion titulo="2. Qué datos recabamos">
          <p>Recabamos únicamente los datos que usted escribe en los formularios de este sitio.</p>
          <p className="font-medium text-grafito">Solicitud de cotización o asesoría</p>
          <ul className={LISTA}>
            <li>Nombre, despacho o empresa, correo y teléfono o WhatsApp.</li>
            <li>Perfil (por ejemplo, arquitecto, constructora o particular).</li>
            <li>Estado y tipo de proyecto, etapa, superficie aproximada y el mensaje que usted escriba.</li>
            <li>Si ya trabaja con un distribuidor, el distribuidor que elija.</li>
          </ul>
          <p className="font-medium text-grafito">Cotización solicitada por un distribuidor</p>
          <ul className={LISTA}>
            <li>Empresa, nombre del ejecutivo, correo y teléfono o WhatsApp.</li>
            <li>Nombre del proyecto, cliente final, ciudad, estado, sector y superficie aproximada.</li>
            <li>Fecha requerida, liga a los planos y el mensaje que usted escriba.</li>
          </ul>
          <p className="font-medium text-grafito">Solicitud para ser distribuidor</p>
          <ul className={LISTA}>
            <li>Nombre, empresa, giro, correo y teléfono o WhatsApp.</li>
            <li>Estado, ciudad y el mensaje que usted escriba.</li>
          </ul>
          <p>No recabamos datos personales sensibles ni datos financieros por estos medios.</p>
        </Seccion>

        <Seccion titulo="3. Para qué usamos sus datos">
          <p>Usamos sus datos para las siguientes finalidades, necesarias para atender lo que usted solicita:</p>
          <ul className={LISTA}>
            <li>Atender su solicitud de cotización o de asesoría técnica.</li>
            <li>
              Canalizar su solicitud al distribuidor autorizado de LYNX que corresponda a su proyecto, o a la
              Dirección Comercial cuando no haya distribuidor en su zona.
            </li>
            <li>Dar seguimiento a su solicitud por teléfono, WhatsApp o correo electrónico.</li>
            <li>Evaluar las solicitudes de quienes desean ser distribuidores.</li>
          </ul>
          <p>
            No usamos sus datos para finalidades distintas de las anteriores. Si en el futuro lo hiciéramos,
            le pediremos su consentimiento antes de hacerlo.
          </p>
        </Seccion>

        <Seccion titulo="4. Con quién compartimos sus datos">
          <p>
            Cuando usted solicita una cotización o asesoría, transferimos sus datos de contacto y los datos de
            su proyecto al distribuidor autorizado que atenderá su proyecto, para que pueda comunicarse con
            usted. Al aceptar este aviso en el formulario, usted consiente esta transferencia.
          </p>
          <p>
            También utilizamos un proveedor de gestión de relaciones con clientes (CRM) que almacena sus
            solicitudes por cuenta de LYNX, como encargado del tratamiento, y que está obligado a mantener la
            confidencialidad de la información. Proveedor: <Pendiente>Nombre del proveedor de CRM pendiente</Pendiente>.
          </p>
          <p>
            No vendemos sus datos. Solo los comunicaremos a terceros distintos de los anteriores cuando una
            autoridad competente lo requiera conforme a la ley.
          </p>
        </Seccion>

        <Seccion titulo="5. Sus derechos ARCO y la revocación del consentimiento">
          <p>
            Usted puede acceder a sus datos, rectificarlos si son inexactos, cancelarlos u oponerse a su
            tratamiento (derechos ARCO), así como revocar en cualquier momento el consentimiento que nos
            otorgó.
          </p>
          <p>
            Para ejercerlos, envíe su solicitud a <a href={`mailto:${EMAIL}`} className={ENLACE}>{EMAIL}</a> e
            incluya:
          </p>
          <ul className={LISTA}>
            <li>Su nombre completo y un medio para comunicarle la respuesta.</li>
            <li>Un documento que acredite su identidad o, en su caso, su representación legal.</li>
            <li>La descripción clara de los datos y del derecho que desea ejercer.</li>
          </ul>
          <p>
            Responderemos en un máximo de 20 días hábiles a partir de que recibamos su solicitud. Persona o
            área encargada de atenderla: <Pendiente>Responsable de datos personales pendiente</Pendiente>.
          </p>
        </Seccion>

        <Seccion titulo="6. Cookies y tecnologías de rastreo">
          <p>
            Este sitio no utiliza herramientas de analítica, publicidad ni cookies de rastreo. Si en el futuro
            las incorporamos, solicitaremos su consentimiento y actualizaremos este aviso antes de usarlas.
          </p>
        </Seccion>

        <Seccion titulo="7. Cambios a este aviso">
          <p>
            Podemos modificar este aviso por cambios legales u operativos. Publicaremos cualquier cambio en
            esta página, con su fecha de actualización.
          </p>
        </Seccion>

        <div className="mt-12">
          <Boton href="/" variante="secundario">
            Volver al inicio
          </Boton>
        </div>
      </div>
    </Contenedor>
  );
}
