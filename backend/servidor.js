import express from 'express';
import { salvarAgenda } from './manipulador/agendaManipulador.js';

const app = express();
const PORT = 3000;

// Permite que o Express leia os dados enviados pelo formulário HTML
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Rota para receber o POST do formulário
app.post('/agendar', (req, res) => {
    const dadosFormulario = req.body;

    // Envia os dados para o manipulador salvar
    const resultado = salvarAgenda(dadosFormulario);

    if (resultado.sucesso) {
        res.send(`
            <div style="font-family: sans-serif; text-align: center; margin-top: 50px;">
                <h1 style="color: #375879;">Convite enviado com sucesso!</h1>
                <p>Recebemos os dados do evento <strong>${dadosFormulario.nome_evento}</strong>.</p>
                <a href="javascript:history.back()">Voltar para o formulário</a>
            </div>
        `);
    } else {
        res.status(500).send('Erro ao salvar o agendamento.');
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
