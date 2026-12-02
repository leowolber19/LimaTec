import { registrarClique } from "./metricas";
import { conteudoSite } from "./conteudo";

export const URL_AREA_CLIENTE = "https://painel.limatecms.com.br/cliente";

export function linkWhatsApp(texto: string): string {
    const numero = conteudoSite.contato.whatsapp.replace(/\D/g, "");
    return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}

export function abreWhatsApp(texto: string, rotulo = "WhatsApp"): void {
    registrarClique(rotulo);
    window.open(linkWhatsApp(texto), "_blank", "noopener,noreferrer");
}

export function registrarCliqueAreaCliente(origem = "Site"): void {
    registrarClique(`Área do cliente (${origem})`);
}
