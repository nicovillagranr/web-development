import type { Variants } from "framer-motion";

// Estas variantes están construidas para ser utilizadas en diferentes elementos del Hero, como el contenedor, los hijos y la imagen.
// Se utilizan para animar la entrada de los elementos en la pantalla de manera secuencial y con efectos de opacidad y desplazamiento.

// Variantes para el bloque de texto (staggered reveal)
export const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15, } }
}

// Cada hijo del contenedor (badge, h1, h2, p, botones)
export const itemVariants: Variants = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
}

// Imagen: entrada desde la derecha
export const imageVariants: Variants = {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 } }
}
