# 🦷 Dental Prime - Projeto Unificado

Site principal da Dental Prime com páginas especializadas integradas.

## 🚀 Início Rápido

### 1. Instalar Dependências
```bash
npm install
```

### 2. Executar em Desenvolvimento
```bash
npm run dev
```

### 3. Acessar as Páginas
- **Homepage:** http://localhost:3000
- **Endodontia:** http://localhost:3000/endodontia
- **Periodontia:** http://localhost:3000/periodontia
- **Invisalign:** http://localhost:3000/invisalign
- **Implantodontia:** http://localhost:3000/implantodontia

## 📁 Estrutura do Projeto

```
lp-nextjs/
├── app/                      # Rotas do Next.js 15
│   ├── page.tsx             # Homepage
│   ├── endodontia/
│   ├── periodontia/
│   ├── invisalign/
│   └── implantodontia/
├── components/              # Componentes organizados por página
│   ├── endodontia/
│   ├── periodontia/
│   ├── invisalign/
│   └── implantodontia/
└── public/                  # Assets organizados por página
    ├── endodontia/
    ├── periodontia/
    ├── invisalign/
    └── implantodontia/
```

## ⚠️ IMPORTANTE

### Tarefa Pendente: Adaptar Implantodontia
A página `/implantodontia` está usando conteúdo temporário do Invisalign. Você precisa:

1. Atualizar textos em `components/implantodontia/`
2. Trocar imagens em `public/implantodontia/`
3. Renomear `InvisalignSection.tsx` para algo relacionado a implantes

## 📚 Documentação Completa

Veja o arquivo **`GUIA-MIGRACAO-COMPLETO.md`** para:
- Detalhes da migração realizada
- Estrutura completa do projeto
- Próximos passos recomendados
- Solução de problemas comuns
- Dicas de desenvolvimento

## 🛠️ Scripts Disponíveis

```bash
npm run dev      # Desenvolvimento
npm run build    # Build de produção
npm run start    # Executar build
npm run lint     # Verificar código
```

## 🔧 Tecnologias

- **Next.js 15.5.4** - Framework React
- **React 18.3.1** - Biblioteca UI
- **TypeScript 5.8.3** - Tipagem
- **Tailwind CSS 3.4.17** - Estilização
- **Radix UI** - Componentes acessíveis
- **Supabase** - Backend (se necessário)

## 📞 Suporte

Para dúvidas sobre a migração, consulte o `GUIA-MIGRACAO-COMPLETO.md`.

---

**Projeto unificado com sucesso em 18/10/2025** ✨
