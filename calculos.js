/**
 * =====================================================================
 *  Módulo: calculos.js
 *  Proyecto: Cálculo de distancias entre objetos paralelos en R³
 *  Autores: Jesus Alfonso Payares Meza, Samuel José Falquez De La Rosa
 *  Asignatura: Cálculo de Varias Variables
 * ---------------------------------------------------------------------
 *  Este módulo expone funciones puras (sin efectos secundarios) para
 *  calcular distancias entre puntos, planos y rectas en el espacio
 *  tridimensional, así como utilidades vectoriales asociadas.
 *
 *  Todas las funciones siguen un estilo funcional: no modifican sus
 *  argumentos y retornan nuevos objetos. Esto facilita su prueba y su
 *  reutilización en cualquier componente del proyecto.
 * =====================================================================
 */

// -------------------- 1. Operaciones vectoriales -------------------- //

/**
 * Resta de dos vectores en R³: a - b.
 * @param {number[]} a Vector minuendo [x, y, z].
 * @param {number[]} b Vector sustraendo [x, y, z].
 * @returns {number[]} Vector diferencia.
 */
function restar(a, b) {
    return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}

/**
 * Producto punto de dos vectores en R³.
 * @param {number[]} a
 * @param {number[]} b
 * @returns {number}
 */
function productoPunto(a, b) {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

/**
 * Producto cruz a × b en R³.
 * @param {number[]} a
 * @param {number[]} b
 * @returns {number[]}
 */
function productoCruz(a, b) {
    return [
        a[1] * b[2] - a[2] * b[1],
        a[2] * b[0] - a[0] * b[2],
        a[0] * b[1] - a[1] * b[0]
    ];
}

/**
 * Norma (longitud) euclidiana de un vector.
 * @param {number[]} v
 * @returns {number}
 */
function norma(v) {
    return Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
}

/**
 * Multiplica un vector por un escalar.
 * @param {number[]} v
 * @param {number} k
 * @returns {number[]}
 */
function escalar(v, k) {
    return [v[0] * k, v[1] * k, v[2] * k];
}

// -------------------- 2. Pruebas de paralelismo --------------------- //

/**
 * Verifica si dos vectores son paralelos (uno es múltiplo escalar
 * del otro). Se utiliza el módulo del producto cruz: dos vectores son
 * paralelos si y solo si su producto cruz es el vector nulo.
 *
 * @param {number[]} u
 * @param {number[]} v
 * @param {number} [tol=1e-9] Tolerancia numérica.
 * @returns {boolean}
 */
function sonParalelos(u, v, tol = 1e-9) {
    const c = productoCruz(u, v);
    return norma(c) < tol;
}

// -------------------- 3. Distancia punto - plano -------------------- //

/**
 * Calcula la distancia perpendicular de un punto P(x0,y0,z0) al
 * plano Ax + By + Cz + D = 0.
 *
 *               | A·x0 + B·y0 + C·z0 + D |
 *       d(P,π) = -------------------------
 *                    √(A² + B² + C²)
 *
 * @param {number[]} P Punto [x0, y0, z0].
 * @param {{A:number,B:number,C:number,D:number}} plano Coeficientes.
 * @returns {{distancia:number, pie:number[], evaluacion:number}}
 *          - distancia: valor de d.
 *          - pie: coordenadas del pie de la perpendicular (proyección
 *                 ortogonal del punto sobre el plano).
 *          - evaluacion: valor con signo de A·x0+B·y0+C·z0+D (útil para
 *                        saber en qué semiespacio está el punto).
 */
function distanciaPuntoPlano(P, plano) {
    const { A, B, C, D } = plano;
    const denom = Math.sqrt(A * A + B * B + C * C);
    if (denom === 0) {
        throw new Error('El vector normal del plano no puede ser cero.');
    }
    const evaluacion = A * P[0] + B * P[1] + C * P[2] + D;
    const distancia = Math.abs(evaluacion) / denom;

    // Pie de la perpendicular = P - (evaluacion / |n|²) · n
    const factor = evaluacion / (denom * denom);
    const pie = [
        P[0] - factor * A,
        P[1] - factor * B,
        P[2] - factor * C
    ];
    return { distancia, pie, evaluacion };
}

// -------------------- 4. Distancia plano - plano (paralelos) -------- //

/**
 * Calcula la distancia entre dos planos paralelos.
 *
 *   π1: Ax + By + Cz + D1 = 0
 *   π2: Ax + By + Cz + D2 = 0   (mismos coeficientes A, B, C)
 *
 *                |D1 - D2|
 *      d(π1,π2) = ---------
 *                √(A²+B²+C²)
 *
 * Si los planos no son paralelos, se intenta normalizar los vectores
 * normales; si aun así no coinciden direcciones, se retorna 0 (los
 * planos se cortan) y se indica con la bandera `paralelos`.
 *
 * @param {{A:number,B:number,C:number,D:number}} p1
 * @param {{A:number,B:number,C:number,D:number}} p2
 * @returns {{distancia:number, paralelos:boolean, coincidentes:boolean}}
 */
function distanciaPlanoPlano(p1, p2) {
    const n1 = [p1.A, p1.B, p1.C];
    const n2 = [p2.A, p2.B, p2.C];

    const paralelos = sonParalelos(n1, n2);
    if (!paralelos) {
        return { distancia: 0, paralelos: false, coincidentes: false };
    }

    // Normalizamos el segundo plano respecto al primero para que tengan
    // exactamente los mismos coeficientes A,B,C. Buscamos k tal que
    // (A2,B2,C2) = k·(A1,B1,C1).
    let k = 1;
    if (n1[0] !== 0) k = n2[0] / n1[0];
    else if (n1[1] !== 0) k = n2[1] / n1[1];
    else k = n2[2] / n1[2];

    const D2norm = p2.D / k; // ajustamos D2 al normalizar n2 -> n1
    const denom = norma(n1);
    const distancia = Math.abs(p1.D - D2norm) / denom;

    const coincidentes = Math.abs(p1.D - D2norm) < 1e-12;
    return { distancia, paralelos: true, coincidentes };
}

// -------------------- 5. Distancia recta - recta (paralelas) -------- //

/**
 * Calcula la distancia entre dos rectas paralelas L1 y L2.
 *
 *   L1: r = P1 + t·v
 *   L2: r = P2 + s·v
 *
 *                |  (P2 - P1) × v  |
 *      d(L1,L2) = ------------------
 *                       |v|
 *
 * @param {number[]} P1 Punto de la recta 1.
 * @param {number[]} P2 Punto de la recta 2.
 * @param {number[]} v  Vector director común (puede ser cualquiera
 *                      paralelo a ambas rectas).
 * @returns {{distancia:number, paralelas:boolean}}
 */
function distanciaRectaRecta(P1, v1, P2, v2) {
    const paralelas = sonParalelos(v1, v2);
    if (!paralelas) {
        return { distancia: NaN, paralelas: false };
    }
    const w = restar(P2, P1);
    const c = productoCruz(w, v1);
    const distancia = norma(c) / norma(v1);
    return { distancia, paralelas: true };
}

// -------------------- 6. Distancia recta - plano (paralelos) -------- //

/**
 * Calcula la distancia entre una recta y un plano que son paralelos
 * (es decir, el vector director de la recta es ortogonal al normal
 * del plano). Si lo son, basta con calcular la distancia de un punto
 * cualquiera de la recta al plano.
 *
 * @param {number[]} P0 Punto de la recta.
 * @param {number[]} v  Vector director de la recta.
 * @param {{A:number,B:number,C:number,D:number}} plano
 * @returns {{distancia:number, paralelos:boolean, contenida:boolean}}
 */
function distanciaRectaPlano(P0, v, plano) {
    const n = [plano.A, plano.B, plano.C];
    const paralelos = Math.abs(productoPunto(v, n)) < 1e-9;
    if (!paralelos) {
        return { distancia: 0, paralelos: false, contenida: false };
    }
    const r = distanciaPuntoPlano(P0, plano);
    return {
        distancia: r.distancia,
        paralelos: true,
        contenida: r.distancia < 1e-9
    };
}

// -------------------- 7. Exportación -------------------------------- //

// Si se carga como módulo Node.js (para pruebas), exportamos las
// funciones; si se carga en navegador, las dejamos en window.
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        restar, productoPunto, productoCruz, norma, escalar,
        sonParalelos,
        distanciaPuntoPlano,
        distanciaPlanoPlano,
        distanciaRectaRecta,
        distanciaRectaPlano
    };
}
