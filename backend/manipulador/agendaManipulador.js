import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Recria o caminho da pasta atual no padrão ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Caminho para o arquivo JSON na pasta 'bd'
const caminhoBanco = path.join(__dirname, '../bd/agendamentos.json');

export function salvarAgenda(dados) {
    try {
        const novoAgendamento = {
            id: Date.now(),
            responsavel: {
                nome: dados.nome,
                email: dados.email_usuario,
                telefone: dados.numero_telefone
            },
            evento: {
                nome: dados.nome_evento,
                data: dados.data,
                horario: dados.horario_evento,
                local: dados.local,
                duracao: dados.duracao_evento,
                publicoEstimado: dados.publico,
                tipoAmbiente: dados.turno === 'manha' ? 'Ar Livre' : 'Fechado'
            },
            dataCadastro: new Date().toISOString()
        };

        let listaAgendamentos = [];

        if (fs.existsSync(caminhoBanco)) {
            const conteudoAtual = fs.readFileSync(caminhoBanco, 'utf-8');
            if (conteudoAtual) {
                listaAgendamentos = JSON.parse(conteudoAtual);
            }
        }

        listaAgendamentos.push(novoAgendamento);
        fs.writeFileSync(caminhoBanco, JSON.stringify(listaAgendamentos, null, 2));

        console.log('Novo agendamento salvo:', novoAgendamento);
        return { sucesso: true };

    } catch (erro) {
        console.error('Erro ao salvar no banco:', erro);
        return { sucesso: false, erro };
    }
}