import type { Musica } from "./musica";
import type { Usuario } from "./usuario";

export interface Avaliacao{
    idAvaliacao: string;
    idUsuarioNavigation: Usuario;
    idMusica: Musica;
    nota: number;
    comentario: string;
}