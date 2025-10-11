# 📦 Sistema de Backup Automatizado

## 🎯 Como Usar

### Fazer Backup (Salvar versão atual)
1. **Duplo clique** em `backup.bat`
2. Digite uma mensagem descritiva das mudanças (ex: "Adicionei seção de contato")
3. Pressione **Enter**
4. Aguarde a confirmação ✅

### Restaurar Versão Anterior
1. **Duplo clique** em `restaurar.bat`
2. Visualize o histórico de versões salvas
3. Copie o **ID** da versão desejada (primeiros caracteres)
4. Cole o ID quando solicitado
5. Digite **"sim"** para confirmar
6. Aguarde a restauração ✅

## 📝 Exemplo de Uso

### Cenário: Você fez alterações e quer salvar
```
1. Duplo clique em backup.bat
2. Digite: "Atualizei cores do header"
3. Enter
✅ Backup salvo com sucesso!
```

### Cenário: Você quer voltar para uma versão anterior
```
1. Duplo clique em restaurar.bat
2. Veja: e918d68 [Commit Inicial] Migração completa...
3. Digite: e918d68
4. Digite: sim
✅ Projeto restaurado!
```

## ⚙️ Comandos Git Úteis (Opcional)

Se quiser usar Git diretamente no terminal:

```bash
# Ver histórico de versões
git log --oneline

# Ver o que foi modificado
git status

# Ver diferenças nos arquivos
git diff

# Voltar para última versão salva
git reset --hard HEAD
```

## 🔍 Dicas

- ✅ Faça backup sempre que fizer mudanças importantes
- ✅ Use mensagens descritivas (ex: "Corrigi bug no formulário")
- ✅ Não precisa fazer backup a cada 5 minutos
- ✅ Antes de restaurar, certifique-se do ID correto
- ⚠️ Restaurar desfaz mudanças não salvas

## 📂 Arquivos do Sistema

- `backup.bat` - Script para salvar versões
- `restaurar.bat` - Script para restaurar versões
- `.git/` - Pasta oculta com histórico (não mexer)
- `.gitignore` - Arquivos que não são salvos (node_modules, etc)

## 🚀 Status Atual

✅ Sistema configurado e pronto para uso
✅ Commit inicial criado
✅ Git configurado com seu email: contato@stormcore.com.br

## 💡 Lembre-se

Este sistema substitui a necessidade de criar arquivos ZIP manualmente. Toda vez que você quiser "salvar uma cópia" do projeto, use o `backup.bat`!
