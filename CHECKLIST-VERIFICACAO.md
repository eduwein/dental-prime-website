# ✅ Checklist de Verificação - Migração Dental Prime

Use este checklist para garantir que tudo está funcionando corretamente.

## 📦 Instalação e Setup

- [ ] Navegue até a pasta do projeto:
  ```bash
  cd "c:\Users\leonr\OneDrive\Escritorio\Projetos\Dental Prime\dental prime lp\lp-nextjs"
  ```

- [ ] Instale as dependências:
  ```bash
  npm install
  ```

- [ ] Inicie o servidor de desenvolvimento:
  ```bash
  npm run dev
  ```

## 🌐 Teste de Rotas

Acesse cada rota no navegador e verifique se carrega sem erros:

- [ ] **Homepage:** http://localhost:3000
  - [ ] Navbar funciona
  - [ ] Imagens carregam
  - [ ] Componentes renderizam
  - [ ] Links funcionam

- [ ] **Endodontia:** http://localhost:3000/endodontia
  - [ ] Navbar carrega
  - [ ] Hero section aparece
  - [ ] Imagens da Dra. Vanessa carregam (`/endodontia/Vanessa3.jpg`)
  - [ ] Logo carrega (`/endodontia/Logo 1.png`)
  - [ ] Background do hero carrega (`/endodontia/fundo-hero.png`)
  - [ ] Botão WhatsApp funciona
  - [ ] Todas as seções renderizam
  - [ ] Footer aparece

- [ ] **Periodontia:** http://localhost:3000/periodontia
  - [ ] Navbar carrega
  - [ ] Hero section aparece
  - [ ] Imagens carregam corretamente
  - [ ] Logo carrega
  - [ ] Background do hero carrega
  - [ ] Botão WhatsApp funciona
  - [ ] Todas as seções renderizam
  - [ ] Footer aparece

- [ ] **Invisalign:** http://localhost:3000/invisalign
  - [ ] Header carrega
  - [ ] Hero section com animações funciona
  - [ ] Logo Invisalign carrega (`/invisalign/logo_invisalign.png`)
  - [ ] Imagem do Dr. Eduardo carrega (`/invisalign/dr eduardo.png`)
  - [ ] Vídeo carrega (`/invisalign/video1.mp4`)
  - [ ] Imagens antes/depois carregam
  - [ ] Fotos da clínica carregam
  - [ ] WhatsApp float aparece
  - [ ] Footer aparece

- [ ] **Implantodontia:** http://localhost:3000/implantodontia
  - [ ] Header carrega
  - [ ] Hero section aparece
  - [ ] Imagens carregam (ainda do Invisalign - OK por enquanto)
  - [ ] Componentes renderizam
  - [ ] Footer aparece
  - [ ] ⚠️ **NOTA:** Conteúdo precisa ser adaptado depois

## 🖼️ Verificação de Assets

- [ ] Todas as imagens da Endodontia estão em `/public/endodontia/`
- [ ] Todas as imagens da Periodontia estão em `/public/periodontia/`
- [ ] Todas as imagens do Invisalign estão em `/public/invisalign/`
- [ ] Todas as imagens da Implantodontia estão em `/public/implantodontia/`

## 🔍 Console do Navegador

Abra o DevTools (F12) e verifique:

- [ ] Sem erros 404 (arquivos não encontrados)
- [ ] Sem erros de JavaScript
- [ ] Sem warnings críticos
- [ ] Imagens carregando com paths corretos

## 📱 Responsividade

Teste em diferentes tamanhos de tela:

- [ ] Mobile (375px)
- [ ] Tablet (768px)
- [ ] Desktop (1024px+)

Para cada página:
- [ ] Layout se adapta
- [ ] Imagens responsivas
- [ ] Menu mobile funciona
- [ ] Textos legíveis

## 🎨 Estilos e Design

- [ ] Cores corretas para cada página
- [ ] Fontes carregam corretamente
- [ ] Animações funcionam (especialmente Invisalign)
- [ ] Hover effects nos botões
- [ ] Transições suaves

## 🔗 Links e Navegação

- [ ] Links internos funcionam
- [ ] Scroll suave para seções (se aplicável)
- [ ] Botões de WhatsApp abrem corretamente
- [ ] Links externos abrem em nova aba (se aplicável)

## ⚙️ Funcionalidades

- [ ] Formulários de contato (se houver)
- [ ] Botões WhatsApp com número correto
- [ ] Modals/Dialogs funcionam (se houver)
- [ ] Carrosséis de imagens funcionam (se houver)
- [ ] Vídeos reproduzem (especialmente na página Invisalign)

## 🏗️ Build de Produção

Teste o build final:

```bash
npm run build
```

- [ ] Build completa sem erros
- [ ] Sem warnings críticos
- [ ] Tamanho do bundle aceitável

Execute o build:

```bash
npm run start
```

- [ ] Todas as páginas carregam corretamente
- [ ] Performance adequada

## 📝 Próximas Tarefas

### Prioridade Alta
- [ ] Adaptar conteúdo da página Implantodontia
- [ ] Renomear `InvisalignSection.tsx` em `/components/implantodontia/`
- [ ] Trocar imagens da Implantodontia
- [ ] Atualizar textos sobre o procedimento

### Prioridade Média
- [ ] Configurar variáveis de ambiente (`.env.local`)
- [ ] Adicionar links para novas páginas no menu principal
- [ ] Melhorar SEO/metadata de cada página
- [ ] Adicionar Google Analytics (se necessário)

### Prioridade Baixa
- [ ] Criar componentes compartilhados para reduzir duplicação
- [ ] Otimizar imagens (WebP, compressão)
- [ ] Adicionar testes (se aplicável)
- [ ] Configurar CI/CD para deploy automático

## 🐛 Problemas Comuns

Se encontrar problemas:

### Imagens não aparecem
1. Verifique o path no código
2. Confirme que a imagem existe na pasta `public/`
3. Limpe o cache: `Ctrl+Shift+R` (navegador)

### Componente não encontrado
1. Verifique o import
2. Confirme que o arquivo existe
3. Reinicie o servidor de desenvolvimento

### Estilos não aplicam
1. Verifique classes Tailwind
2. Confirme que `tailwind.config.ts` está correto
3. Reinicie o servidor

### Build falha
1. Limpe `.next`: `rm -rf .next`
2. Reinstale: `npm install`
3. Tente novamente: `npm run build`

## ✅ Conclusão

Quando todos os itens estiverem marcados:

- ✅ **Migração concluída com sucesso!**
- ✅ **Pronto para desenvolvimento adicional**
- ✅ **Pronto para deploy (após adaptações na Implantodontia)**

---

**Última atualização:** 18/10/2025
