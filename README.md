# renatocol.github.io

Repositório de aplicativos e simuladores desenvolvidos com HTML, CSS e JavaScript puro, sem dependências de servidor ou frameworks. Todos os apps rodam diretamente no navegador.

---

## Apps disponíveis

### 🔋 Autonomia EV — disponível no Google Play
**[Baixar no Google Play](https://play.google.com/store/apps/details?id=io.github.renatocol.autonomia_ev)** · [versão web: renatocol.github.io/autonomia_ev.html](https://renatocol.github.io/autonomia_ev.html)

App para quem tem carro elétrico: mostra o consumo real, a autonomia e quanto você economiza em relação a um carro a gasolina ou etanol. Funciona com qualquer veículo elétrico e é gratuito, sem anúncios, sem cadastro e sem compras internas. Os dados ficam salvos só no seu dispositivo.

**Funcionalidades:**

Economia real em relação à gasolina ou ao etanol: no total, por mês, por ano, por viagem e nos trajetos frequentes, com projeção anual no seu ritmo de uso. O custo considera as perdas na recarga.

Calculadora de autonomia com modelo físico de consumo que se ajusta aos seus dados reais, considerando velocidade, temperatura, ar-condicionado, tráfego, número de ocupantes e topografia.

Registro de viagens ponta a ponta ou trecho a trecho (Viagem ativa), histórico com gráficos de eficiência e planejamento de viagens longas com paradas de recarga.

Tema claro/escuro, exportação/importação de dados em JSON e funcionamento offline.

**Tecnologia:** HTML · CSS · JavaScript puro · SVG · localStorage · Android (Trusted Web Activity)

© 2026 Renato Perim Colistete · desenvolvido com assistência de Claude (Anthropic)

---

### ⚡ Simulador Abastecimento Elétrico
[`simulador_abast_eletrico.html`](./simulador_abast_eletrico.html)

Simulador que compara o custo mensal de abastecimento entre um carro elétrico e um carro a gasolina, contemplando dois perfis de usuário: quem possui carregador doméstico e quem depende exclusivamente de carregadores públicos pagos. Os parâmetros são ajustáveis via sliders — tarifas de energia (doméstica e pública), preço da gasolina, eficiência dos veículos e quilometragem mensal. O app inclui modo claro/escuro e salvamento automático das configurações no navegador.

**Como usar:**

Acesse diretamente pelo navegador: [renatocol.github.io/simulador_abast_eletrico.html](https://renatocol.github.io/simulador_abast_eletrico.html)

Para instalar como app no celular: menu do navegador (⋮) → Adicionar à tela inicial. 

Configure tarifas, preços e quilometragem diretamente pelos sliders. O app funciona offline após a primeira visita e salva todos os dados localmente no dispositivo.

> **Já tem um carro elétrico?** Com o [Autonomia EV](https://play.google.com/store/apps/details?id=io.github.renatocol.autonomia_ev) você registra suas viagens e vê quanto economiza de verdade.

**Tecnologia:** HTML · CSS · JavaScript puro · SVG · localStorage

© 2026 Renato Perim Colistete · desenvolvido com assistência de Claude (Anthropic)

---

## Licença

Distribuído sob a licença MIT. Consulte o arquivo [LICENSE](./LICENSE) para mais informações.

© 2026 Renato Perim Colistete
