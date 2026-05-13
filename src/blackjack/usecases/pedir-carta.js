 /**
  * 
  * @param {Array<String>} deckCartas es un arreglo de string
  * @returns {String} retorna la carta del deck
  */
 
 // Esta función me permite tomar una carta
 export const pedirCarta = (deckCartas) => {
     if ( deckCartas.length === 0 ) {
         throw 'No hay cartas en el deck';
        }
        return deckCartas.pop();
    }