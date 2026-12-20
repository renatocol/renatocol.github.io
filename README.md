# renatocol.github.io

Repositório de aplicativos e simuladores desenvolvidos com HTML, CSS e JavaScript puro, sem dependências de servidor ou frameworks. Todos os apps rodam diretamente no navegador.

---

## Apps disponíveis

### 🔋 Autonomia EV — disponível no Google Play
**[Baixar no Google Play](https://play.google.com/store/apps/details?id=io.github.renatocol.autonomia_ev)** · [versão web: renatocol.github.io/autonomia_ev.html](https://renatocol.github.io/autonomia_ev.html)

Autonomia EV mostra o consumo real e a autonomia do seu carro elétrico. É 100% gratuito, sem anúncios, sem cadastro e sem compras internas. Todos os dados ficam salvos no seu dispositivo; nenhuma informação é enviada para servidores externos.

Configure o seu carro elétrico uma vez e o app elabora automaticamente um modelo físico de consumo, que se ajusta aos seus dados reais de uso a cada viagem registrada. Assim, a estimativa de autonomia passa a refletir o seu jeito de dirigir e não somente os números dos fabricantes de carros elétricos.

**Funcionalidades:**

Economia: veja quanto você economiza em relação a um carro a gasolina ou etanol — no total, por mês, por ano, por viagem e nos trajetos recorrentes — e projete a economia anual no seu ritmo de uso. O custo considera as perdas na recarga.

Calculadora de autonomia: estima quantos km você roda com a bateria atual, considerando velocidade, temperatura, ar-condicionado, tráfego, número de ocupantes e relevo; com o desnível em metros, o app calcula a energia gasta nas subidas e a recuperada nas descidas.

Registro de viagens ponta a ponta ou trecho a trecho (Viagem ativa), com cálculo automático de consumo (kWh/100 km), eficiência, velocidade média, custo por km e comparação com o painel do veículo. Na Viagem ativa, os horários são marcados automaticamente a cada parada e a distância pode vir do odômetro, do painel ou do trajeto gravado no GPS.

Importe o trajeto gravado por GPS (arquivo GPX) e distância, horários, paradas e desnível são preenchidos automaticamente.

Histórico com gráficos de eficiência por viagem e ao longo dos km acumulados, além de ajuste automático do modelo ao seu consumo real, separado para cidade, estrada e trajetos mistos.

Planejamento de viagens longas: calcula as paradas de recarga e o tempo estimado com base no seu consumo real. Escolha origem e destino entre os municípios do Brasil ou os seus lugares salvos (Casa, Trabalho), e o desnível é calculado pelas altitudes. Informe o tempo de rota do Google Maps para estimar a duração com as recargas incluídas.

Eletropostos rápidos (DC): veja os postos no caminho, na ordem da viagem, e os sugeridos para cada parada; busque por cidade, rodovia ou rede, ou veja os mais próximos de você; abra o mapa do Open Charge Map ou trace a rota até o posto no Google Maps.

Sugestão de paradas: o app sugere onde recarregar ao longo da rota, com folga de segurança e preferência por carregadores de 50 kW ou mais. Indique uma cidade em "Passando por" para seguir o caminho que você prefere e abra a rota completa, com as paradas, no Google Maps.

Avisos de segurança: o app indica quando uma parada fica longe de postos conhecidos ou quando a bateria chegaria abaixo da margem escolhida.

Funciona com qualquer veículo elétrico: informe capacidade da bateria, autonomia Inmetro e WLTP, tipo de carroceria, dimensões, pneus e peso — o app deriva os coeficientes do modelo automaticamente.

Tema claro/escuro, exportação/importação de dados em JSON e funcionamento offline, inclusive a lista de eletropostos.

Dados de eletropostos: Open Charge Map (CC BY 4.0). Coordenadas e altitudes dos municípios: IBGE.

**Tecnologia:** HTML · CSS · JavaScript puro · SVG · localStorage · Android (Trusted Web Activity)

© 2026 Renato Perim Colistete · Desenvolvido com assistência de Claude (Anthropic) · Todos os direitos reservados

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
