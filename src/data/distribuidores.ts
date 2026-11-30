// Distribuidores autorizados. Los usa el formulario de asesoría para enrutar
// cada solicitud (canal 100% protegido).
// ⚠ TODOS SON DE EJEMPLO (PLAN.md §8, pregunta 3).

export type Distribuidor = {
  id: string;
  nombre: string;
  ciudad: string;
  estados: string[]; // estados que atiende
  telefono: string; // como se muestra
  email: string;
  direccion: string;
  bitrixUserId?: number; // responsable en Bitrix; vacío = sin asignar
  ejemplo: boolean;
};

export const DISTRIBUIDORES: Distribuidor[] = [
  {
    id: "occidente", nombre: "Distribuidor Occidente", ciudad: "Guadalajara",
    estados: ["Jalisco", "Colima", "Nayarit", "Michoacán"],
    telefono: "33 0000 0001", email: "occidente@ejemplo.com", direccion: "Av. Ejemplo 100, Guadalajara, Jal.",
    ejemplo: true,
  },
  {
    id: "centro", nombre: "Distribuidor Centro", ciudad: "Ciudad de México",
    estados: ["Ciudad de México", "Estado de México", "Puebla", "Querétaro", "Morelos", "Hidalgo"],
    telefono: "55 0000 0002", email: "centro@ejemplo.com", direccion: "Calle Ejemplo 200, CDMX",
    ejemplo: true,
  },
  {
    id: "norte", nombre: "Distribuidor Norte", ciudad: "Monterrey",
    estados: ["Nuevo León", "Coahuila", "Tamaulipas"],
    telefono: "81 0000 0003", email: "norte@ejemplo.com", direccion: "Blvd. Ejemplo 300, Monterrey, N.L.",
    ejemplo: true,
  },
];

/** Quién atiende si no hay distribuidor en la zona. ⚠ Por confirmar (pregunta 4). */
export const SIN_DISTRIBUIDOR = "Dirección Comercial LYNX";

export function distribuidorPorEstado(estado: string) {
  return DISTRIBUIDORES.find((d) => d.estados.includes(estado));
}

export const ESTADOS = [
  "Aguascalientes", "Baja California", "Baja California Sur", "Campeche", "Chiapas",
  "Chihuahua", "Ciudad de México", "Coahuila", "Colima", "Durango", "Estado de México",
  "Guanajuato", "Guerrero", "Hidalgo", "Jalisco", "Michoacán", "Morelos", "Nayarit",
  "Nuevo León", "Oaxaca", "Puebla", "Querétaro", "Quintana Roo", "San Luis Potosí",
  "Sinaloa", "Sonora", "Tabasco", "Tamaulipas", "Tlaxcala", "Veracruz", "Yucatán", "Zacatecas",
];
