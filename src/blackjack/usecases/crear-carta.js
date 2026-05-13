export const crearCarta = ( carta, turno, divCartasJugadores ) => {

    const imgCarta = document.createElement('img');
    imgCarta.src = `public/cartas/${ carta }.png`; //3H, JD
    imgCarta.classList.add('carta');
    divCartasJugadores[turno].append( imgCarta );

}