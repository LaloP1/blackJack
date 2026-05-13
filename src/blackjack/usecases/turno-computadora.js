import { pedirCarta } from ".";
import { acumularPuntos } from ".";
import { crearCarta } from ".";
import { determinarGanador } from ".";

// turno de la computadora
export const turnoComputadora = ( puntosMinimos, deck, puntosJugadores, puntosHTML, divCartasJugadores ) => {

    let puntosComputadora = 0;
    do {
        const carta = pedirCarta(deck);
        puntosComputadora = acumularPuntos(carta, puntosJugadores.length - 1, puntosJugadores, puntosHTML);
        crearCarta(carta, puntosJugadores.length - 1, divCartasJugadores  );

    } while(  (puntosComputadora < puntosMinimos)  && (puntosMinimos <= 21 ) );

    determinarGanador(puntosJugadores);
}